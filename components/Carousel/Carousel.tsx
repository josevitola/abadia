import React from 'react'
import styles from "./Carousel.module.scss";
import { CarouselCard } from './components/CarouselCard';

interface CarouselProps {
    editions: { id: string; title: string; }[];
}

const Carousel = ({ editions }: CarouselProps) => {
    return (
        <div className={styles.carousel}>
            {editions.map((edition) => (
                <CarouselCard key={edition.id} href={`/editions/${edition.id}`} title={edition.title} />
            ))}
        </div>
    )
}

export default Carousel