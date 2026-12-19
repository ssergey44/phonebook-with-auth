import Statistics from "./Statistics/Statistics";
import FeedbackOptions from "./FeedbackOptions/FeedbackOptions";
import Section from "./Section/Section";
import Notification from "./Notification/Notification";
import { useDispatch, useSelector } from "react-redux";
import {
    increamentBad,
    increamentGood,
    increamentNeutral,
} from "../../store/feedback/feedbackSlice";
import type { RootState } from "../../store/store";

const buttons = ["good", "neutral", "bad"];

function Feedback() {
    const { good, neutral, bad } = useSelector(
        (store: RootState) => store.feedback,
    );
    const dispatch = useDispatch();

    const countTotalFeedback = () => {
        return good + neutral + bad;
    };

    const countPositiveFeedbackPercentage = () => {
        return Math.ceil((good / countTotalFeedback()) * 100);
    };

    const handleClick = (buttonName: string) => {
        switch (buttonName) {
            case "good":
                dispatch(increamentGood());
                break;
            case "neutral":
                dispatch(increamentNeutral());
                break;
            case "bad":
                dispatch(increamentBad());
                break;
            default:
                return;
        }
    };

    const total = countTotalFeedback();
    const positivePrecentage = countPositiveFeedbackPercentage();

    return (
        <div className="feedback">
            <Section title="Please leave a feedback">
                <FeedbackOptions
                    options={buttons}
                    onLeaveFeedback={handleClick}
                />
            </Section>
            <Section title="Statistics">
                {total === 0 ? (
                    <Notification message="No feedback left" />
                ) : (
                    <Statistics
                        good={good}
                        neutral={neutral}
                        bad={bad}
                        total={total}
                        positivePrecentage={positivePrecentage}
                    />
                )}
            </Section>
        </div>
    );
}

export default Feedback;
