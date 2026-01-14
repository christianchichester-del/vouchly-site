"use client"

import { useState, useEffect } from 'react'
import { Package, TrendingUp, Bell, Calculator as CalcIcon } from 'lucide-react'
import { IngredientCard } from '@/components/ingredientscout/ingredient-card'
import { PriceAlertModal } from '@/components/ingredientscout/price-alert-modal'
import { LandedCostCalculator } from '@/components/ingredientscout/landed-cost-calculator'
import { mockIngredients, Ingredient, getIngredientWithAlerts } from '@/lib/ingredientscout-data'

export default function IngredientScoutDashboard() {
  const [ingredients, setIngredients] = useState<Ingredient[]>([])
  const [selectedIngredient, setSelectedIngredient] = useState<Ingredient | null>(null)
  const [alertModalOpen, setAlertModalOpen] = useState(false)

  // Load ingredients with saved alert settings
  useEffect(() => {
    const loadedIngredients = mockIngredients.map(ing => getIngredientWithAlerts(ing))
    setIngredients(loadedIngredients)
  }, [])

  // Refresh ingredients when alerts are updated
  const handleAlertUpdate = () => {
    const loadedIngredients = mockIngredients.map(ing => getIngredientWithAlerts(ing))
    setIngredients(loadedIngredients)
  }

  const handleSetAlert = (ingredient: Ingredient) => {
    setSelectedIngredient(ingredient)
    setAlertModalOpen(true)
  }

  // Calculate statistics
  const priceIncreases = ingredients.filter(i => i.changePercent > 0).length
  const priceDecreases = ingredients.filter(i => i.changePercent < 0).length
  const activeAlerts = ingredients.filter(i => i.alertEnabled).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6 max-w-7xl">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-sage-600 rounded-lg">
                <Package className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">IngredientScout</h1>
                <p className="text-sm text-muted-foreground">
                  CPG Supply Chain Intelligence
                </p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="flex items-center gap-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-sage-600">{ingredients.length}</p>
                <p className="text-xs text-muted-foreground">Tracked</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-destructive">{priceIncreases}</p>
                <p className="text-xs text-muted-foreground">Rising</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-sage-600">{priceDecreases}</p>
                <p className="text-xs text-muted-foreground">Falling</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{activeAlerts}</p>
                <p className="text-xs text-muted-foreground">Alerts</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Info Banner */}
        <div className="mb-8 p-6 bg-sage-50 border border-sage-200 rounded-lg">
          <div className="flex items-start gap-4">
            <div className="p-2 bg-sage-600 rounded-lg shrink-0">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-semibold text-sage-900 mb-1">
                Real-Time Market Intelligence
              </h2>
              <p className="text-sm text-sage-700">
                Track ingredient prices, set custom alerts, and calculate landed costs to make informed purchasing decisions for your CPG business.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Bell className="h-4 w-4 text-sage-600" />
              <CalcIcon className="h-4 w-4 text-sage-600" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Ingredient Cards */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Ingredient Watchlist</h2>
              <p className="text-sm text-muted-foreground">
                {ingredients.length} ingredients
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ingredients.map((ingredient) => (
                <IngredientCard
                  key={ingredient.id}
                  ingredient={ingredient}
                  onSetAlert={handleSetAlert}
                />
              ))}
            </div>
          </div>

          {/* Right Column: Calculator */}
          <div className="lg:col-span-1">
            <LandedCostCalculator />
          </div>
        </div>
      </main>

      {/* Price Alert Modal */}
      <PriceAlertModal
        ingredient={selectedIngredient}
        open={alertModalOpen}
        onOpenChange={setAlertModalOpen}
        onAlertSet={handleAlertUpdate}
      />

      {/* Footer */}
      <footer className="mt-16 border-t bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6 max-w-7xl">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <p className="text-sm text-muted-foreground">
              © 2026 IngredientScout. Market data updated daily.
            </p>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span>Last updated: {new Date().toLocaleDateString()}</span>
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 bg-sage-500 rounded-full animate-pulse"></span>
                Live
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
