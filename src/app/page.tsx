import { FeedbackForm } from '@/components/feedback-form';

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
            <h1 className="text-4xl font-headline font-bold">
              Feedback Flow
            </h1>
            <p className="text-muted-foreground mt-2">
              We'd love to hear your thoughts!
            </p>
        </div>
        <FeedbackForm />
      </div>
    </main>
  );
}
