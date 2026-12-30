type FinancialSale = {
  id: string
  totalAmount: string | number
  amountPaid: string | number
}

type FinancialReturn = {
  id: string
  saleId?: string | null
  totalRefund: string | number
  refundMethod?: string | null
  status?: string | null
  createdAt?: string | number | Date | null
}

export interface ReturnFinancialImpact {
  outstandingBySaleId: Map<string, number>
  creditBySaleId: Map<string, number>
  creditByReturnId: Map<string, number>
  unlinkedCredits: number
}

function amount(value: string | number | null | undefined): number {
  const parsed = typeof value === "number" ? value : Number.parseFloat(value ?? "0")
  return Number.isFinite(parsed) ? parsed : 0
}

function roundAmount(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100
}

function timestamp(value: string | number | Date | null | undefined): number {
  if (value instanceof Date) return value.getTime()
  if (typeof value === "number") return value
  return value ? new Date(value).getTime() : 0
}

export type SalePaymentStatus = "paid" | "partial" | "unpaid"

export function calculateSalePaymentStatus(
  totalAmount: string | number,
  amountPaid: string | number,
): SalePaymentStatus {
  const total = roundAmount(Math.max(0, amount(totalAmount)))
  const paid = roundAmount(Math.max(0, amount(amountPaid)))

  if (total <= 0 || paid >= total) return "paid"
  return paid <= 0 ? "unpaid" : "partial"
}

export function calculateReturnFinancialImpact(
  sales: FinancialSale[],
  returns: FinancialReturn[],
): ReturnFinancialImpact {
  const outstandingBySaleId = new Map(
    sales.map((sale) => [
      sale.id,
      roundAmount(amount(sale.totalAmount) - amount(sale.amountPaid)),
    ]),
  )
  const creditBySaleId = new Map<string, number>()
  const creditByReturnId = new Map<string, number>()
  let unlinkedCredits = 0

  const chronologicalReturns = [...returns]
    .filter((record) => record.status == null || record.status === "completed")
    .sort((left, right) => {
      const byDate = timestamp(left.createdAt) - timestamp(right.createdAt)
      return byDate || left.id.localeCompare(right.id)
    })

  for (const record of chronologicalReturns) {
    const refund = Math.max(0, amount(record.totalRefund))
    let credit = 0

    if (record.saleId && outstandingBySaleId.has(record.saleId)) {
      const outstanding = outstandingBySaleId.get(record.saleId) ?? 0
      credit = record.refundMethod === "credit"
        ? refund
        : Math.min(refund, Math.max(0, outstanding))
      outstandingBySaleId.set(record.saleId, roundAmount(outstanding - credit))
      creditBySaleId.set(record.saleId, roundAmount((creditBySaleId.get(record.saleId) ?? 0) + credit))
    } else if (!record.saleId && record.refundMethod === "credit") {
      credit = refund
      unlinkedCredits = roundAmount(unlinkedCredits + credit)
    }

    creditByReturnId.set(record.id, roundAmount(credit))
  }

  return { outstandingBySaleId, creditBySaleId, creditByReturnId, unlinkedCredits }
}

export function calculateCustomerOutstanding(
  sales: FinancialSale[],
  returns: FinancialReturn[],
): number {
  const { outstandingBySaleId, unlinkedCredits } = calculateReturnFinancialImpact(sales, returns)
  const saleOutstanding = Array.from(outstandingBySaleId.values()).reduce((sum, value) => sum + value, 0)
  return roundAmount(saleOutstanding - unlinkedCredits)
}

export function getReturnItemRefund(
  itemSubtotal: string | number,
  itemQuantity: number,
  returnQuantity: number,
  alreadyReturned = 0,
): number {
  if (!Number.isInteger(itemQuantity) || itemQuantity <= 0 ||
      !Number.isInteger(returnQuantity) || returnQuantity <= 0 ||
      !Number.isInteger(alreadyReturned) || alreadyReturned < 0 ||
      alreadyReturned + returnQuantity > itemQuantity) {
    throw new Error("Return quantity must be a positive whole number within the sold quantity")
  }

  const subtotal = amount(itemSubtotal)
  const roundedBefore = roundAmount(subtotal * alreadyReturned / itemQuantity)
  const roundedAfter = roundAmount(subtotal * (alreadyReturned + returnQuantity) / itemQuantity)
  return roundAmount(roundedAfter - roundedBefore)
}
