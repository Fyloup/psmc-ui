// Browser bundle that exposes React 19 to the reference previews as globals (design.md D13). The
// previews call React.createElement and ReactDOM.createRoot, which is all this bundle exposes.
import * as React from "react";
import * as ReactDOMClient from "react-dom/client";

Object.assign(globalThis, { React, ReactDOM: { createRoot: ReactDOMClient.createRoot } });
