/**
 * One diagnostic, on the `<div>`. Configured for this fixture with
 * `allow: ["form", "input"]`, which repeats the built-in `form`.
 *
 * Not named `host-*`, so the options that glob sets cannot reach it.
 */

declare const FormLayout: (props: { children?: unknown }) => unknown;
declare const save: () => void;

export const Settings = () => (
  <div>
    <form onSubmit={save}>
      <input type="hidden" name="plan" />
      <FormLayout />
    </form>
  </div>
);
