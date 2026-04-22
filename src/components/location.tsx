"use client"

import {
  Map as MapCN,
  MapMarker,
  MarkerContent,
  MarkerPopup,
  MarkerTooltip,
} from "@/components/ui/map"
import { Card } from "@/components/ui/card"
import { Building2 } from "lucide-react"
const Location = () => {
  return (
    <div className="max-w-6xl mx-auto">
      <Card className="aspect-video p-0 overflow-hidden">
        <MapCN center={[-0.1159504, 51.528467]} zoom={11}>
          <MapMarker latitude={51.528467} longitude={-0.1159504}>
            <MarkerContent>
              <Building2 className="text-indigo-400" />
            </MarkerContent>
            <MarkerTooltip>Weirdsoft LTD</MarkerTooltip>
            <MarkerPopup>
              <div className="space-y-1">
                <p className="text-foreground font-medium">Weirdsoft LTD</p>
                <p className="text-muted-foreground text-xs">
                  2 Frederick St, London WC1X 0ND, United Kingdom
                </p>
              </div>
            </MarkerPopup>
          </MapMarker>
        </MapCN>
      </Card>
    </div>
  )
}
export default Location
