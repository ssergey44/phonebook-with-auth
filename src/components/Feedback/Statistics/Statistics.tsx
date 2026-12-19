interface StatisticsProps {
    good: number;
    neutral: number;
    bad: number;
    total: number;
    positivePrecentage: number;
}

function Statistics({
    good,
    neutral,
    bad,
    total,
    positivePrecentage,
}: StatisticsProps) {
    return (
        <ul className="feedback__list">
            <li className="feedback__list_item">Good: {good}</li>
            <li className="feedback__list_item">Neutral: {neutral}</li>
            <li className="feedback__list_item">Bad: {bad}</li>
            <li className="feedback__list_item">Total: {total}</li>
            <li className="feedback__list_item">
                Positive feedback: {positivePrecentage ? positivePrecentage : 0}
                %
            </li>
        </ul>
    );
}

export default Statistics;
