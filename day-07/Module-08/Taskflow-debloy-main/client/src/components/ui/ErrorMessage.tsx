type ErrorMessageProps = {
  message: string;
};

export default function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <p className="error-message" role="alert">
      Something went wrong while talking to the server ({message}). Please
      refresh the page or try again in a moment.
    </p>
  );
}
