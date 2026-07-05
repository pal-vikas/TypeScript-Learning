# React + TypeScript Concepts Used

This README explains only the concepts used in the following files:

* `Buttons.tsx`
* `App.tsx`

---

# 1. Import

### `Buttons.tsx`

```tsx
import type React from "react";
```

Imports only the React type for TypeScript.

### `App.tsx`

```tsx
import Buttons from "./components/Buttons";
```

Imports the `Buttons` component into `App.tsx`.

---

# 2. Export

```tsx
export default Buttons;
```

Exports the `Buttons` component so it can be used in other files.

---

# 3. Interface

```tsx
interface MyButtonProps {
    title: string | number;
    onClick?: () => void;
    isValid?: boolean;
}
```

An interface defines the structure of the props object.

---

# 4. Type Annotation

```tsx
title: string | number;
```

Specifies the allowed data types for `title`.

---

# 5. Union Type

```tsx
string | number
```

The value can be either:

* `string`
* `number`

---

# 6. Optional Properties (`?`)

```tsx
onClick?: () => void;
isValid?: boolean;
```

The `?` indicates that these props are optional.

---

# 7. Function Type

```tsx
() => void
```

Represents a function that:

* Takes no parameters.
* Returns nothing (`void`).

---

# 8. Boolean Type

```tsx
isValid?: boolean;
```

Accepts only:

* `true`
* `false`

---

# 9. React Functional Component (`React.FC`)

```tsx
const Buttons: React.FC<MyButtonProps> = (props) => { ... }
```

Defines `Buttons` as a React Functional Component with props of type `MyButtonProps`.

---

# 10. Props

```tsx
const Buttons: React.FC<MyButtonProps> = (props) => {
```

Props are values passed from the parent component (`App`) to the child component (`Buttons`).

---

# 11. Object Destructuring

```tsx
const { title, onClick, isValid } = props;
```

Extracts values from the `props` object into individual variables.

---

# 12. JSX

```tsx
return (
    <div>
        <button>{title}</button>
    </div>
);
```

JSX allows writing HTML-like syntax inside React components.

---

# 13. Event Handling

```tsx
<button onClick={onClick}>
```

Executes the `onClick` function when the button is clicked.

---

# 14. HTML Attribute

```tsx
disabled={isValid}
```

Sets the button's `disabled` attribute based on the value of `isValid`.

---

# 15. JavaScript Expression in JSX

```tsx
{title}
```

Curly braces allow JavaScript expressions inside JSX.

---

# 16. Arrow Function

```tsx
() => {
    alert("ok");
}
```

Uses JavaScript arrow function syntax.

---

# 17. Anonymous Function

```tsx
() => {
    alert("ok");
}
```

A function without a name.

---

# 18. Parent Component

```tsx
function App() {
```

`App` is the parent component because it renders the `Buttons` component.

---

# 19. Child Component

```tsx
<Buttons />
```

`Buttons` is the child component because it is rendered inside `App`.

---

# 20. Component Reusability

The same component is used multiple times with different props.

```tsx
<Buttons title="My Button" onClick={() => alert("ok")} />

<Buttons title={1} isValid={true} />
```

---

# Summary

## TypeScript

* Interface
* Type Annotation
* Union Type
* Optional Properties
* Function Type
* Boolean Type
* `React.FC`
* Type-only Import

## React

* Functional Component
* Props
* Parent Component
* Child Component
* JSX
* Event Handling
* HTML Attributes
* Component Reusability

## JavaScript

* Import & Export
* Object Destructuring
* Arrow Function
* Anonymous Function
* JavaScript Expressions in JSX
