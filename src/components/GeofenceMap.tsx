"use client";

import React, { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

// Placeholder token - user should update in .env.local
mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN || "pk.eyJ1IjoiZ2VvZmVudGluZy1wcm8iLCJhIjoiY2x1MjN4YjR5MGZ5NDJpcXo4Zzl5eGxlNyJ9.placeholder";

interface GeofenceMapProps {
  onGeofenceChange: (geofence: { type: string, coordinates: number[], radius: number }) => void;
  initialRadius?: number;
}

export default function GeofenceMap({ onGeofenceChange, initialRadius = 500 }: GeofenceMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const [lng] = useState(-74.0060); // Default to NYC
  const [lat] = useState(40.7128);
  const [zoom] = useState(12);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    mapRef.current = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: "mapbox://styles/mapbox/dark-v11",
      center: [lng, lat],
      zoom: zoom,
    });

    mapRef.current.addControl(new mapboxgl.NavigationControl(), "top-right");

    mapRef.current.on("click", (e) => {
      const { lng: clickedLng, lat: clickedLat } = e.lngLat;
      
      // Clear existing markers if any
      // Add a marker and a circle (geofence)
      onGeofenceChange({
        type: "Point",
        coordinates: [clickedLng, clickedLat],
        radius: initialRadius,
      });
    });

    return () => mapRef.current?.remove();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative w-full h-[450px] rounded-2xl overflow-hidden border border-border shadow-inner">
      <div ref={mapContainerRef} className="absolute inset-0" />
      <div className="absolute top-4 left-4 z-10 px-4 py-2 bg-background/80 backdrop-blur-md border border-border rounded-lg shadow-lg">
        <p className="text-xs font-bold text-foreground/70 uppercase tracking-widest">Map Controls</p>
        <p className="text-[10px] text-foreground/40">Click to set geofence center</p>
      </div>
    </div>
  );
}
