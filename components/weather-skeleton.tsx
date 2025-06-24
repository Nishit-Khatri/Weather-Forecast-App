import { Card, CardContent, CardHeader } from "@/components/ui/card"

export function WeatherSkeleton() {
  return (
    <Card className="mb-6">
      <CardHeader>
        <div className="h-6 w-1/3 bg-gray-200 rounded animate-pulse"></div>
        <div className="h-4 w-1/4 bg-gray-200 rounded animate-pulse mt-2"></div>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="flex flex-col items-center">
            <div className="h-16 w-16 bg-gray-200 rounded-full animate-pulse mb-4"></div>
            <div className="h-8 w-20 bg-gray-200 rounded animate-pulse mb-2"></div>
            <div className="h-4 w-16 bg-gray-200 rounded animate-pulse mb-2"></div>
            <div className="h-6 w-24 bg-gray-200 rounded animate-pulse"></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="h-8 w-8 bg-gray-200 rounded animate-pulse"></div>
                <div>
                  <div className="h-4 w-16 bg-gray-200 rounded animate-pulse mb-1"></div>
                  <div className="h-5 w-12 bg-gray-200 rounded animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 p-3 bg-gray-100 rounded-lg">
          <div className="h-5 w-1/3 bg-gray-200 rounded animate-pulse"></div>
        </div>
      </CardContent>
    </Card>
  )
}
