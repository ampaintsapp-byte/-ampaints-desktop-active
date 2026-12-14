import { strict as assert } from "node:assert"
import { describe, it } from "node:test"
import {
  calculateCustomerOutstanding,
  calculateReturnFinancialImpact,
  getReturnItemRefund,
} from "./financials"

describe("return financial calculations", () => {
  it("limits cash refunds to the remaining bill balance", () => {
    const impact = calculateReturnFinancialImpact(
      [{ id: "sale-1", totalAmount: "100", amountPaid: "80" }],
      [
        { id: "return-1", saleId: "sale-1", totalRefund: "50", refundMethod: "cash" },
        { id: "return-2", saleId: "sale-1", totalRefund: "30", refundMethod: "cash" },
      ],
    )

    assert.equal(impact.creditByReturnId.get("return-1"), 20)
    assert.equal(impact.creditByReturnId.get("return-2"), 0)
    assert.equal(impact.outstandingBySaleId.get("sale-1"), 0)
  })

  it("retains credit refunds as customer account credit and ignores pending returns", () => {
    const outstanding = calculateCustomerOutstanding(
      [{ id: "sale-1", totalAmount: "100", amountPaid: "80" }],
      [
        { id: "return-1", saleId: "sale-1", totalRefund: "50", refundMethod: "credit" },
        { id: "return-2", saleId: null, totalRefund: "10", refundMethod: "credit" },
        { id: "return-3", saleId: "sale-1", totalRefund: "100", refundMethod: "credit", status: "pending" },
      ],
    )

    assert.equal(outstanding, -40)
  })

  it("allocates rounded item refunds across partial returns without losing cents", () => {
    const refunds = [1, 1, 1].map((quantity, index) =>
      getReturnItemRefund("100", 3, quantity, index),
    )

    assert.deepEqual(refunds, [33.33, 33.34, 33.33])
    assert.equal(refunds.reduce((sum, refund) => sum + refund, 0), 100)
  })
})
