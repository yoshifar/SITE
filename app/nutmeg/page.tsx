import { NutmegGame } from '@/components/NutmegGame';

export default function NutmegPage() {
  return (
    <div className="container page-section">
      <h1 className="page-title">משחק בסגנון Nutmeg!</h1>
      <p className="page-description">
        גרסה עצמאית שנבנתה מאפס בהשראת הדינמיקה של Nutmeg: שליטה מהירה, הגנה צפופה וחלון תזמון קטן לניקוד.
      </p>
      <NutmegGame />
    </div>
  );
}
