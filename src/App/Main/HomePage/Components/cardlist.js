import React from 'react';
import Card from '../../../../Components/ui/card';

const CardList = () => {
    const motorParts = [
        { id: 1, title: 'Akrapovič Exhaust', price: '12,500', category: 'PERFORMANCE', image: 'https://images.unsplash.com/photo-1611082135602-5e45a2307567?auto=format&fit=crop&q=80&w=600', discount: '20% OFF' },
        { id: 2, title: 'Brembo Brake Pads', price: '3,800', category: 'BRAKING', image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=600' },
        { id: 3, title: 'Racing Piston Kit', price: '5,200', category: 'ENGINE', image: 'https://images.unsplash.com/photo-1590503520241-9839fa360611?auto=format&fit=crop&q=80&w=600', discount: '15% OFF' },
        { id: 4, title: 'Pirelli Angel City', price: '4,500', category: 'TIRES', image: 'https://images.unsplash.com/photo-1589118949245-7d38baf380d6?auto=format&fit=crop&q=80&w=600' },
        { id: 5, title: 'Öhlins Suspension', price: '25,000', category: 'SUSPENSION', image: 'https://images.unsplash.com/photo-1582234033100-84586411130d?auto=format&fit=crop&q=80&w=600', discount: '10% OFF' },
        { id: 6, title: 'LED Headlight V2', price: '1,200', category: 'LIGHTING', image: 'https://images.unsplash.com/photo-1609138005826-b5317b9668f4?auto=format&fit=crop&q=80&w=600' },
        { id: 7, title: 'RK Gold Chain Set', price: '2,800', category: 'DRIVETRAIN', image: 'https://images.unsplash.com/photo-1591147551068-07e376826639?auto=format&fit=crop&q=80&w=600' },
        { id: 8, title: 'CNC Lever Set', price: '1,500', category: 'ACCESSORIES', image: 'https://images.unsplash.com/photo-1621360841013-c7683c659ec6?auto=format&fit=crop&q=80&w=600', discount: '5% OFF' }
    ];

    return (
        <div className="card-grid-layout">
            {motorParts.map(part => (
                <Card key={part.id} {...part} />
            ))}
        </div>
    );
};

export default CardList;