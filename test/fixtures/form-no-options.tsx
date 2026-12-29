/**
 * One diagnostic, on the `<div>`. Configured for this fixture with
 * no options at all.
 *
 * Not named `host-*`, so the options that glob sets cannot reach it.
 */

declare const FormLayout: (props: { children?: unknown }) => unknown;
declare const save: () => void;

export const Settings = () => (
  <div>
    <form onSubmit={save}>
      <FormLayout />
    </form>
  </div>
);
