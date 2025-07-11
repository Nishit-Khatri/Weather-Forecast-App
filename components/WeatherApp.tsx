"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import {
  Search,
  MapPin,
  Thermometer,
  Droplets,
  Wind,
  Eye,
  Plus,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { Preloader } from "@/components/preloader";
import { WeatherSkeleton } from "@/components/weather-skeleton";
import { BackgroundAnimations } from "@/components/background-animations";
import { WeatherBackground } from "@/components/weather-background";

// TypeScript interfaces
interface WeatherData {
  location: {
    name: string;
    region: string;
    country: string;
  };
  current: {
    temp_c: number;
    temp_f: number;
    condition: {
      text: string;
      icon: string;
    };
    wind_kph: number;
    humidity: number;
    feelslike_c: number;
    uv: number;
    vis_km: number;
    wind_dir: string;
  };
}

interface SavedLocation {
  id: string;
  name: string;
  region: string;
  country: string;
  weather?: WeatherData;
  url?: string;
}

const WeatherApp: React.FC = () => {
  const [query, setQuery] = useState("");
  const [_weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [savedLocations, setSavedLocations] = useState<SavedLocation[]>([]);
  const [savedAnimation, setSavedAnimation] = useState<string | null>(null);
  const [searchAnimation, setSearchAnimation] = useState(false);
  const [currentWeather, setCurrentWeather] = useState<WeatherData | null>(
    null
  );

  const [_appLoaded, setAppLoaded] = useState(false);

  const API_KEY = process.env.NEXT_PUBLIC_API_KEY;

  const fetchWeather = async (location: string) => {
    if (!location.trim()) return;

    setLoading(true);
    setError(null);

    const response = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${location}&days=3&aqi=no&alerts=no`
    );
    const data = await response.json();
    try {
      if (!response.ok) {
        throw new Error("Location not found");
      }

      setWeather(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setWeather(null);
    } finally {
      setLoading(false);
      return data;
    }
  };

  const addToSaved = () => {
    if (!currentWeather) return;

    const newLocation = {
      id: Date.now().toString(),
      name: currentWeather.location.name,
      region: currentWeather.location.region,
      country: currentWeather.location.country,
      weather: JSON.parse(JSON.stringify(currentWeather)),
      url: currentWeather.current.condition.icon,
    };

    setSavedAnimation(newLocation.id);
    setTimeout(() => setSavedAnimation(null), 1000);

    setSavedLocations((prev) => [...prev, newLocation]);
  };

  const loadSavedLocationWeather = async (
    location: SavedLocation
  ): Promise<void> => {
    setLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 800));

      const data: WeatherData = await fetchWeather(
        `${location.name}, ${location.region}, ${location.country}`
      );

      setCurrentWeather(data);
    } catch (error) {
      console.error("Failed to fetch weather:", error);
      setCurrentWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const removeFromSaved = (id: string) => {
    setSavedLocations((prev) => prev.filter((loc) => loc.id !== id));
  };
  const searchWeather = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setError("");
    setSearchAnimation(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const data = await fetchWeather(query);
      setCurrentWeather(data);
    } catch (_err) {
      setError("Failed to fetch weather data. Please try again.");
    } finally {
      setLoading(false);
      setSearchAnimation(false);
    }
  };
  useEffect(() => {
    const loadDefaultWeather = async () => {
      await new Promise((resolve) => setTimeout(resolve, 2500));
      const data = await fetchWeather("Mumbai,India");
      setCurrentWeather(data);
      setAppLoaded(true);
    };
    loadDefaultWeather();
  }, []);

  return (
    <>
      <Preloader />

      {/* Background Animations */}
      <BackgroundAnimations />
      {currentWeather?.current ? (
        <WeatherBackground
          weatherCondition={currentWeather.current.condition.text}
        />
      ) : (
        <div className="text-sm text-red-500">No weather data available</div>
      )}

      <div className="min-h-screen relative z-10 p-4">
        <motion.div
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 2.2 }}
        >
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 2.4 }}
          >
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              Weather App
            </h1>
            <p className="text-gray-600">
              Get weather information for any location worldwide
            </p>
          </motion.div>

          {/* Search Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 2.6 }}
          >
            <Card className="mb-8 backdrop-blur-sm bg-white/80 text-black">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="h-5 w-5 text-blue-500" />
                  Search Location
                </CardTitle>
                <CardDescription>
                  Enter a city, state, or country to get current weather
                  information
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Input
                    placeholder="e.g., London, Paris, New York, Tokyo..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && searchWeather()}
                    className="flex-1 bg-white"
                  />
                  <Button
                    onClick={searchWeather}
                    disabled={loading}
                    className="relative overflow-hidden bg-amber-100 hover:bg-amber-200 text-black"
                  >
                    {searchAnimation && (
                      <motion.div
                        className="absolute inset-0 bg-amber-200 "
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 1.5 }}
                      />
                    )}
                    <span className="relative z-10">
                      {loading ? (
                        <div className="flex items-center gap-2">
                          <span className="h-4 w-4 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
                          <span>Searching...</span>
                        </div>
                      ) : (
                        "Search"
                      )}
                    </span>
                  </Button>
                </div>
                {error && (
                  <motion.p
                    className="text-red-500 text-sm mt-2"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {error}
                  </motion.p>
                )}
              </CardContent>
            </Card>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Current Weather */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 2.8 }}
            >
              {loading ? (
                <WeatherSkeleton />
              ) : (
                currentWeather && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                    <Card className="mb-6 backdrop-blur-sm bg-white/80">
                      <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                          {currentWeather?.location?.name ? (
                            <CardTitle className="flex items-center gap-2 text-black">
                              <MapPin className="h-5 w-5" />
                              {currentWeather.location.name}
                            </CardTitle>
                          ) : (
                            <div className="text-gray-500 text-sm">
                              Loading location...
                            </div>
                          )}

                          {currentWeather?.location ? (
                            <CardDescription>
                              {currentWeather.location.region &&
                                `${currentWeather.location.region}, `}
                              {currentWeather.location.country}
                            </CardDescription>
                          ) : (
                            <div className="text-gray-500 text-sm">
                              Loading location...
                            </div>
                          )}
                        </div>
                        <Button
                          onClick={addToSaved}
                          size="sm"
                          variant="outline"
                          className="relative overflow-hidden"
                        >
                          <Plus className="h-4 w-4 mr-1" />
                          Save
                          <motion.span
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{
                              scale: [0, 1.5, 0],
                              opacity: [0, 0.8, 0],
                            }}
                            transition={{ duration: 0.8 }}
                            className="absolute inset-0 bg-blue-200 rounded-full"
                          />
                        </Button>
                      </CardHeader>
                      <CardContent>
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="text-center text-black">
                            <motion.div
                              className="text-2xl ml-34"
                              initial={{ scale: 0.8, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ duration: 0.5, delay: 0.2 }}
                            >
                              {currentWeather?.current?.condition?.icon ? (
                                <Image
                                  height={64}
                                  width={64}
                                  src={`https:${currentWeather.current.condition.icon}`}
                                  alt={
                                    currentWeather.current.condition.text ||
                                    "Weather Icon"
                                  }
                                />
                              ) : (
                                <div className="text-sm text-muted">
                                  Loading icon...
                                </div>
                              )}
                            </motion.div>
                            <motion.div
                              className="text-4xl font-bold mb-1"
                              initial={{ y: 10, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              transition={{ duration: 0.5, delay: 0.3 }}
                            >
                              {currentWeather?.current?.temp_c != null
                                ? `${currentWeather.current.temp_c}°C`
                                : "N/A"}
                            </motion.div>
                            <motion.div
                              className="text-gray-600 mb-2"
                              initial={{ y: 10, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              transition={{ duration: 0.5, delay: 0.4 }}
                            >
                              {currentWeather?.current?.temp_f != null
                                ? `${currentWeather.current.temp_f}°F`
                                : "N/A"}
                            </motion.div>
                            <motion.div
                              initial={{ y: 10, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              transition={{ duration: 0.5, delay: 0.5 }}
                            >
                              <Badge variant="secondary" className="text-sm">
                                {currentWeather?.current?.condition?.text ??
                                  "Condition not available"}
                              </Badge>
                            </motion.div>
                          </div>

                          <div className="grid grid-cols-2 gap-4 text-black">
                            {[
                              {
                                icon: (
                                  <Thermometer className="h-4 w-4 text-orange-500" />
                                ),
                                label: "Feels like",
                                value: `${
                                  currentWeather?.current?.feelslike_c ?? "N/A"
                                }°C`,
                                delay: 0.3,
                              },
                              {
                                icon: (
                                  <Droplets className="h-4 w-4 text-blue-500" />
                                ),
                                label: "Humidity",
                                value: `${
                                  currentWeather?.current?.humidity ?? "N/A"
                                }%`,
                                delay: 0.4,
                              },
                              {
                                icon: (
                                  <Wind className="h-4 w-4 text-gray-500" />
                                ),
                                label: "Wind",
                                value: `${
                                  currentWeather?.current?.wind_kph ?? "N/A"
                                } km/h ${
                                  currentWeather?.current?.wind_dir ?? ""
                                }`,
                                delay: 0.5,
                              },
                              {
                                icon: (
                                  <Eye className="h-4 w-4 text-purple-500" />
                                ),
                                label: "Visibility",
                                value: `${
                                  currentWeather?.current?.vis_km ?? "N/A"
                                } km`,
                                delay: 0.6,
                              },
                            ].map((item, index) => (
                              <motion.div
                                key={index}
                                className="flex items-center gap-2"
                                initial={{ x: 20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{
                                  duration: 0.5,
                                  delay: item.delay,
                                }}
                              >
                                {item.icon}
                                <div>
                                  <div className="text-sm text-gray-600">
                                    {item.label}
                                  </div>
                                  <div className="font-semibold">
                                    {item.value}
                                  </div>
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </div>

                        <motion.div
                          className="mt-4 p-3 bg-yellow-50 rounded-lg"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: 0.7 }}
                        >
                          <div className="flex items-center gap-2">
                            <div className="text-yellow-600 font-semibold">
                              UV Index: {currentWeather?.current?.uv ?? "N/A"}
                            </div>
                            <Badge
                              variant={
                                (currentWeather?.current?.uv ?? 0) > 7
                                  ? "destructive"
                                  : (currentWeather?.current?.uv ?? 0) > 3
                                  ? "default"
                                  : "secondary"
                              }
                            >
                              {(currentWeather?.current?.uv ?? 0) > 7
                                ? "High"
                                : (currentWeather?.current?.uv ?? 0) > 3
                                ? "Moderate"
                                : "Low"}
                            </Badge>
                          </div>
                        </motion.div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              )}
            </motion.div>

            {/* Saved Locations */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 3.0 }}
            >
              <Card className="backdrop-blur-sm bg-white/80 text-black">
                <CardHeader>
                  <CardTitle>Saved Locations</CardTitle>
                  <CardDescription>
                    Your favorite weather locations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {savedLocations.length === 0 ? (
                    <motion.p
                      className="text-gray-500 text-center py-4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5 }}
                    >
                      No saved locations yet. Search for a location and save it!
                    </motion.p>
                  ) : (
                    <div className="space-y-3">
                      <AnimatePresence>
                        {savedLocations.map((location) => (
                          <motion.div
                            key={location.id}
                            className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
                            onClick={() => {
                              loadSavedLocationWeather(location);
                              setQuery(location.name);
                            }}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{
                              opacity: 1,
                              x: 0,
                              scale:
                                savedAnimation === location.id
                                  ? [1, 1.05, 1]
                                  : 1,
                              backgroundColor:
                                savedAnimation === location.id
                                  ? ["#ffffff", "#fff8e1", "#ffffff"]
                                  : "#ffffff",
                            }}
                            exit={{
                              opacity: 0,
                              x: -20,
                              height: 0,
                              marginTop: 0,
                              marginBottom: 0,
                            }}
                            transition={{ duration: 0.3 }}
                          >
                            <div className="flex-1">
                              <div className="font-medium">{location.name}</div>
                              <div className="text-sm text-gray-600">
                                {location.region && `${location.region}, `}
                                {location.country}
                              </div>
                              {location.weather && (
                                <div className="flex items-center gap-2 mt-1">
                                  <Image
                                    height={64}
                                    width={64}
                                    src={`https:${location.weather.current.condition.icon}`}
                                    alt={
                                      location.weather.current.condition.text
                                    }
                                    className="w-8 h-8"
                                  />
                                  <span className="text-2xl font-medium">
                                    {location.weather.current.temp_c}°C
                                  </span>
                                </div>
                              )}
                            </div>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={(e) => {
                                e.stopPropagation();
                                removeFromSaved(location.id);
                              }}
                              className="relative"
                            >
                              <X className="h-4 w-4" />
                              <motion.span
                                initial={{ scale: 0 }}
                                whileTap={{ scale: 4, opacity: 0 }}
                                transition={{ duration: 0.4 }}
                                className="absolute inset-0 bg-red-100 rounded-full"
                              />
                            </Button>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Quick Search Suggestions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 3.2 }}
          >
            <Card className="mt-6 backdrop-blur-sm bg-white/80">
              <CardHeader>
                <CardTitle>Popular Locations</CardTitle>
                <CardDescription>
                  Quick access to major cities worldwide
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {[
                    "London, UK",
                    "New York, USA",
                    "Tokyo, Japan",
                    "Paris, France",
                    "Sydney, Australia",
                    "Dubai, UAE",
                    "Mumbai, India",
                    "Berlin, Germany",
                  ].map((city, index) => (
                    <motion.div
                      key={city}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 3.2 + index * 0.1 }}
                    >
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setQuery(city);
                          setLoading(true);

                          // Simulate API delay
                          setTimeout(async () => {
                            const data = await fetchWeather(city);
                            setCurrentWeather(data);
                            setLoading(false);
                          }, 800);
                        }}
                        className="relative overflow-hidden"
                      >
                        <motion.span
                          initial={{ width: "0%" }}
                          whileHover={{ width: "100%" }}
                          className="absolute inset-0 bg-amber-100 opacity-50"
                          style={{ originX: 0 }}
                          transition={{ duration: 0.3 }}
                        />
                        <span className="relative z-10">{city}</span>
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </>
  );
};

export default WeatherApp;
