"use client"

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Calculator, DollarSign, Ship, FileText, ArrowRight } from 'lucide-react'

export function LandedCostCalculator() {
  const [marketPrice, setMarketPrice] = useState<string>('100')
  const [quantity, setQuantity] = useState<string>('500')
  const [shippingCost, setShippingCost] = useState<string>('250')
  const [tariffs, setTariffs] = useState<string>('150')
  const [processing, setProcessing] = useState<string>('50')
  const [totalCost, setTotalCost] = useState<number>(0)
  const [perUnitCost, setPerUnitCost] = useState<number>(0)

  useEffect(() => {
    const mp = parseFloat(marketPrice) || 0
    const qty = parseFloat(quantity) || 0
    const ship = parseFloat(shippingCost) || 0
    const tar = parseFloat(tariffs) || 0
    const proc = parseFloat(processing) || 0

    const subtotal = mp * qty
    const total = subtotal + ship + tar + proc
    const perUnit = qty > 0 ? total / qty : 0

    setTotalCost(total)
    setPerUnitCost(perUnit)
  }, [marketPrice, quantity, shippingCost, tariffs, processing])

  const handleReset = () => {
    setMarketPrice('100')
    setQuantity('500')
    setShippingCost('250')
    setTariffs('150')
    setProcessing('50')
  }

  return (
    <Card className="sticky top-4">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="h-5 w-5 text-sage-600" />
          Landed Cost Calculator
        </CardTitle>
        <CardDescription>
          Calculate the total cost per unit including all fees
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Market Price */}
        <div className="space-y-2">
          <Label htmlFor="market-price" className="flex items-center gap-2 text-sm">
            <DollarSign className="h-4 w-4 text-muted-foreground" />
            Market Price (per unit)
          </Label>
          <Input
            id="market-price"
            type="number"
            min="0"
            step="0.01"
            value={marketPrice}
            onChange={(e) => setMarketPrice(e.target.value)}
            placeholder="100.00"
          />
        </div>

        {/* Quantity */}
        <div className="space-y-2">
          <Label htmlFor="quantity" className="flex items-center gap-2 text-sm">
            <FileText className="h-4 w-4 text-muted-foreground" />
            Quantity (units)
          </Label>
          <Input
            id="quantity"
            type="number"
            min="0"
            step="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="500"
          />
        </div>

        {/* Subtotal */}
        <div className="p-3 bg-muted rounded-lg">
          <p className="text-xs text-muted-foreground mb-1">Subtotal (Market Price × Quantity)</p>
          <p className="text-lg font-semibold">
            ${((parseFloat(marketPrice) || 0) * (parseFloat(quantity) || 0)).toFixed(2)}
          </p>
        </div>

        <div className="border-t pt-4 space-y-4">
          {/* Shipping Cost */}
          <div className="space-y-2">
            <Label htmlFor="shipping" className="flex items-center gap-2 text-sm">
              <Ship className="h-4 w-4 text-muted-foreground" />
              Shipping Cost
            </Label>
            <Input
              id="shipping"
              type="number"
              min="0"
              step="0.01"
              value={shippingCost}
              onChange={(e) => setShippingCost(e.target.value)}
              placeholder="250.00"
            />
          </div>

          {/* Tariffs */}
          <div className="space-y-2">
            <Label htmlFor="tariffs" className="text-sm">
              Tariffs & Duties
            </Label>
            <Input
              id="tariffs"
              type="number"
              min="0"
              step="0.01"
              value={tariffs}
              onChange={(e) => setTariffs(e.target.value)}
              placeholder="150.00"
            />
          </div>

          {/* Processing Fees */}
          <div className="space-y-2">
            <Label htmlFor="processing" className="text-sm">
              Processing & Handling
            </Label>
            <Input
              id="processing"
              type="number"
              min="0"
              step="0.01"
              value={processing}
              onChange={(e) => setProcessing(e.target.value)}
              placeholder="50.00"
            />
          </div>
        </div>

        {/* Results */}
        <div className="border-t pt-4 space-y-3">
          <div className="flex items-center justify-center">
            <ArrowRight className="h-5 w-5 text-muted-foreground" />
          </div>

          <div className="p-4 bg-sage-50 border-2 border-sage-200 rounded-lg space-y-3">
            <div>
              <p className="text-xs text-sage-700 mb-1">Total Landed Cost</p>
              <p className="text-3xl font-bold text-sage-900">
                ${totalCost.toFixed(2)}
              </p>
            </div>

            <div className="pt-2 border-t border-sage-200">
              <p className="text-xs text-sage-700 mb-1">Cost Per Unit</p>
              <p className="text-2xl font-semibold text-sage-800">
                ${perUnitCost.toFixed(2)}
              </p>
            </div>
          </div>

          {/* Breakdown */}
          <div className="text-xs space-y-1 text-muted-foreground">
            <div className="flex justify-between">
              <span>Goods:</span>
              <span className="font-medium">
                ${((parseFloat(marketPrice) || 0) * (parseFloat(quantity) || 0)).toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Shipping:</span>
              <span className="font-medium">${(parseFloat(shippingCost) || 0).toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tariffs:</span>
              <span className="font-medium">${(parseFloat(tariffs) || 0).toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Processing:</span>
              <span className="font-medium">${(parseFloat(processing) || 0).toFixed(2)}</span>
            </div>
          </div>
        </div>

        <Button
          variant="outline"
          className="w-full"
          onClick={handleReset}
        >
          Reset Calculator
        </Button>
      </CardContent>
    </Card>
  )
}
