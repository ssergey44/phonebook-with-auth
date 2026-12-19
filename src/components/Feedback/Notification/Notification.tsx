interface NotificationProps {
    message: string;
}

function Notification({ message }: NotificationProps) {
    return <p className="message">{message}</p>;
}

export default Notification;
