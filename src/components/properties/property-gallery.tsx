'use client'

import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from '@/components/ui/carousel'
import { Card, CardContent } from '@/components/ui/card'
import { Home } from 'lucide-react'

interface PropertyGalleryProps {
    images: string[]
    name: string
}

export function PropertyGallery({ images, name }: PropertyGalleryProps) {
    if (!images || images.length === 0) {
        return (
            <Card className="overflow-hidden">
                <CardContent className="p-0">
                    <div className="aspect-video bg-muted flex items-center justify-center">
                        <Home className="h-12 w-12 text-muted-foreground" />
                    </div>
                </CardContent>
            </Card>
        )
    }

    return (
        <Card className="overflow-hidden">
            <CardContent className="p-0">
                <Carousel className="w-full">
                    <CarouselContent>
                        {images.map((image, index) => (
                            <CarouselItem key={index}>
                                <div className="aspect-video relative">
                                    <img
                                        src={image}
                                        alt={`${name} - ${index + 1}`}
                                        className="object-cover w-full h-full"
                                    />
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="left-4" />
                    <CarouselNext className="right-4" />
                </Carousel>
            </CardContent>
        </Card>
    )
}
