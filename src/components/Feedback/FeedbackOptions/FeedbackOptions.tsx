interface FeedbackOptionsProps {
    options: string[];
    onLeaveFeedback: (item: string) => void;
}

function FeedbackOptions({ options, onLeaveFeedback }: FeedbackOptionsProps) {
    return (
        <ul className="button__list">
            {options.map((item) => (
                <li className="button__item">
                    <button
                        onClick={() => onLeaveFeedback(item)}
                        className="button"
                    >
                        {item}
                    </button>
                </li>
            ))}
        </ul>
    );
}

export default FeedbackOptions;
