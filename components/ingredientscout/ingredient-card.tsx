"use client"

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { Bell, TrendingUp, TrendingDown, Mail } from 'lucide-react'
import { Ingredient } from '@/lib/ingredientscout-data'
import { cn } from '@/lib/utils'

interface IngredientCardProps {
  ingredient: Ingredient
  onSetAlert: (ingredient: Ingredient) => void
}

export function IngredientCard({ ingredient, onSetAlert }: IngredientCardProps) {
  const [activeTab, setActiveTab] = useState('overview')

  const isPositiveChange = ingredient.changePercent >= 0
  const TrendIcon = isPositiveChange ? TrendingUp : TrendingDown

  return (
    <Card className="overflow-hidden border-2 hover:border-sage-500 transition-colors">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg font-semibold">{ingredient.name}</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">{ingredient.category}</p>
          </div>
          <Button
            variant={ingredient.alertEnabled ? "default" : "outline"}
            size="sm"
            onClick={() => onSetAlert(ingredient)}
            className={cn(
              "ml-2",
              ingredient.alertEnabled && "bg-sage-600 hover:bg-sage-700"
            )}
          >
            <Bell className="h-4 w-4 mr-1" />
            {ingredient.alertEnabled ? 'Alert On' : 'Set Alert'}
          </Button>
        </div>
      </CardHeader>

      <CardContent className="pb-4">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="suppliers">Suppliers</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4 mt-4">
            {/* Current Price */}
            <div className="flex items-baseline justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Current Price</p>
                <p className="text-2xl font-bold">
                  ${ingredient.currentPrice.toFixed(2)}
                  <span className="text-sm font-normal text-muted-foreground ml-1">
                    {ingredient.unit}
                  </span>
                </p>
              </div>
              <Badge
                variant={isPositiveChange ? "destructive" : "default"}
                className={cn(
                  "flex items-center gap-1",
                  !isPositiveChange && "bg-sage-600 hover:bg-sage-700"
                )}
              >
                <TrendIcon className="h-3 w-3" />
                {isPositiveChange ? '+' : ''}{ingredient.changePercent.toFixed(1)}%
              </Badge>
            </div>

            {/* Price Chart */}
            <div className="mt-4">
              <p className="text-xs text-muted-foreground mb-2">30-Day Price Trend</p>
              <ResponsiveContainer width="100%" height={120}>
                <LineChart data={ingredient.priceHistory}>
                  <XAxis
                    dataKey="date"
                    hide
                  />
                  <YAxis
                    domain={['dataMin - 0.5', 'dataMax + 0.5']}
                    hide
                  />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-popover border rounded-lg shadow-lg p-2 text-xs">
                            <p className="font-semibold">${payload[0].value}</p>
                            <p className="text-muted-foreground">{payload[0].payload.date}</p>
                          </div>
                        )
                      }
                      return null
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="price"
                    stroke={isPositiveChange ? "hsl(var(--destructive))" : "hsl(var(--sage-500))"}
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Alert Info */}
            {ingredient.alertEnabled && ingredient.alertThreshold && (
              <div className="mt-3 p-3 bg-sage-50 border border-sage-200 rounded-lg">
                <p className="text-xs font-medium text-sage-900">
                  Active Alert: ±{ingredient.alertThreshold}% threshold
                </p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="suppliers" className="mt-4">
            <div className="space-y-3">
              {ingredient.suppliers.map((supplier) => (
                <div
                  key={supplier.id}
                  className="p-3 border rounded-lg hover:bg-accent transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-sm">{supplier.name}</h4>
                      <p className="text-xs text-muted-foreground">{supplier.location}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500">★</span>
                      <span className="text-xs font-medium">{supplier.rating}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                    <span>Min: {supplier.minOrder}</span>
                    <span>Lead: {supplier.leadTime}</span>
                  </div>

                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full text-xs h-7 hover:bg-sage-50 hover:border-sage-500"
                  >
                    <Mail className="h-3 w-3 mr-1" />
                    Contact Supplier
                  </Button>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
