import ora from 'ora';

export function createStatus() {
  const enabled =
    process.stderr.isTTY && Number(process.stderr.columns) > 0 && !process.env.NO_COLOR;
  let spinner = null;
  return {
    start(text) {
      if (!enabled) return;
      spinner = ora({ text, color: 'yellow', spinner: 'dots' }).start();
    },
    update(text) {
      if (spinner) spinner.text = text;
    },
    stop() {
      if (spinner) {
        spinner.stop();
        spinner = null;
      }
    }
  };
}
