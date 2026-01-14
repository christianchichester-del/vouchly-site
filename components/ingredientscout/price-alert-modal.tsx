"use client"

import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Bell, TrendingUp, TrendingDown } from 'lucide-react'
import { Ingredient, saveAlertSettings } from '@/lib/ingredientscout-data'

interface PriceAlertModalProps {
  ingredient: Ingredient | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onAlertSet: () => void
}

export function PriceAlertModal({
  ingredient,
  open,
  onOpenChange,
  onAlertSet
}: PriceAlertModalProps) {
  const [threshold, setThreshold] = useState<string>('10')
  const [enabled, setEnabled] = useState<boolean>(true)

  useEffect(() => {
    if (ingredient) {
      setThreshold(ingredient.alertThreshold?.toString() || '10')
      setEnabled(ingredient.alertEnabled ?? true)
    }
  }, [ingredient])

  const handleSave = () => {
    if (!ingredient) return

    const thresholdValue = parseFloat(threshold) || 10
    saveAlertSettings(ingredient.id, thresholdValue, enabled)
    onAlertSet()
    onOpenChange(false)
  }

  const handleRemove = () => {
    if (!ingredient) return

    saveAlertSettings(ingredient.id, 0, false)
    onAlertSet()
    onOpenChange(false)
  }

  if (!ingredient) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-sage-600" />
            Price Alert for {ingredient.name}
          </DialogTitle>
          <DialogDescription>
            Get notified when the price changes significantly. We'll alert you via email and dashboard notifications.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Current Price Info */}
          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Current Price</p>
                <p className="text-2xl font-bold">
                  ${ingredient.currentPrice.toFixed(2)}
                  <span className="text-sm font-normal text-muted-foreground ml-1">
                    {ingredient.unit}
                  </span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">30-Day Change</p>
                <div className="flex items-center gap-1">
                  {ingredient.changePercent >= 0 ? (
                    <TrendingUp className="h-4 w-4 text-destructive" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-sage-600" />
                  )}
                  <span className={`text-lg font-semibold ${
                    ingredient.changePercent >= 0 ? 'text-destructive' : 'text-sage-600'
                  }`}>
                    {ingredient.changePercent >= 0 ? '+' : ''}{ingredient.changePercent.toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Alert Settings */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="alert-enabled" className="text-base font-semibold">
                  Enable Alert
                </Label>
                <p className="text-sm text-muted-foreground">
                  Receive notifications when threshold is met
                </p>
              </div>
              <Switch
                id="alert-enabled"
                checked={enabled}
                onCheckedChange={setEnabled}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="threshold" className="text-base font-semibold">
                Price Change Threshold
              </Label>
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    ±
                  </span>
                  <Input
                    id="threshold"
                    type="number"
                    min="0"
                    max="100"
                    step="0.5"
                    value={threshold}
                    onChange={(e) => setThreshold(e.target.value)}
                    className="pl-8 pr-12"
                    disabled={!enabled}
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                    %
                  </span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                You'll be notified if the price increases or decreases by more than this percentage
              </p>
            </div>

            {/* Example Calculation */}
            {enabled && parseFloat(threshold) > 0 && (
              <div className="p-3 bg-sage-50 border border-sage-200 rounded-lg">
                <p className="text-xs font-medium text-sage-900 mb-2">Alert Triggers:</p>
                <div className="space-y-1 text-xs text-sage-700">
                  <p>• Price rises above: ${(ingredient.currentPrice * (1 + parseFloat(threshold) / 100)).toFixed(2)}</p>
                  <p>• Price falls below: ${(ingredient.currentPrice * (1 - parseFloat(threshold) / 100)).toFixed(2)}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <DialogFooter className="flex gap-2">
          {ingredient.alertEnabled && (
            <Button
              variant="outline"
              onClick={handleRemove}
              className="mr-auto"
            >
              Remove Alert
            </Button>
          )}
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            className="bg-sage-600 hover:bg-sage-700"
          >
            <Bell className="h-4 w-4 mr-2" />
            {ingredient.alertEnabled ? 'Update Alert' : 'Set Alert'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
