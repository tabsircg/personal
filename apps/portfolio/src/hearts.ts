interface State {
  storage: {
    sql: {
      exec(
        query: string,
        ...values: (string | number)[]
      ): { one(): Record<string, number> };
    };
  };
}

const MOST_HEARTS = 50;
const VISITOR = /^[\w-]{1,100}$/;

const refuse = (message: string) =>
  Response.json({ error: message }, { status: 400 });

export class Hearts {
  private sql: State["storage"]["sql"];

  constructor(state: State) {
    this.sql = state.storage.sql;
    this.sql.exec(
      "CREATE TABLE IF NOT EXISTS hearts (visitor TEXT PRIMARY KEY, count INTEGER NOT NULL)",
    );
  }

  async fetch(request: Request) {
    const visitor = new URL(request.url).searchParams.get("visitor") ?? "";
    if (!VISITOR.test(visitor)) return refuse("Unknown visitor");

    if (request.method === "POST") {
      const count = Number(await request.text());
      if (!Number.isInteger(count) || count < 1 || count > MOST_HEARTS) {
        return refuse(`Send a count from 1 to ${MOST_HEARTS}`);
      }
      this.sql.exec(
        "INSERT INTO hearts VALUES (?, ?) ON CONFLICT (visitor) DO UPDATE SET count = MAX(count, excluded.count)",
        visitor,
        count,
      );
    }

    return Response.json(
      this.sql
        .exec(
          "SELECT COALESCE(SUM(count), 0) AS score, COALESCE(SUM(count) FILTER (WHERE visitor = ?), 0) AS mine FROM hearts",
          visitor,
        )
        .one(),
    );
  }
}
