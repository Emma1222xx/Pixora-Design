import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/app/root.tsx");import.meta.env = {"BASE_URL": "/", "DEV": true, "MODE": "development", "NEXT_PUBLIC_BASE_CREATE_USER_CONTENT_URL": "https://raw.createusercontent.com", "NEXT_PUBLIC_CREATE_API_BASE_URL": "https://api.createanything.com", "NEXT_PUBLIC_CREATE_APP_URL": "https://e2ae5a6f-daff-4fa9-af37-1a35a98d1325.web.createdevserver.com", "NEXT_PUBLIC_CREATE_BASE_URL": "https://www.createanything.com", "NEXT_PUBLIC_CREATE_ENV": "DEVELOPMENT", "NEXT_PUBLIC_CREATE_HOST": "e2ae5a6f-daff-4fa9-af37-1a35a98d1325.created.app", "NEXT_PUBLIC_GOOGLE_MAPS_API_KEY": "AIzaSyC7GoMXod0iQii4GCmqQkha4tBz4YCRb2M", "NEXT_PUBLIC_PROJECT_GROUP_ID": "e2ae5a6f-daff-4fa9-af37-1a35a98d1325", "PROD": false, "REACT_ROUTER_HONO_SERVER_ASSETS_DIR": "assets", "REACT_ROUTER_HONO_SERVER_BASENAME": "/", "REACT_ROUTER_HONO_SERVER_BUILD_DIRECTORY": "build", "REACT_ROUTER_HONO_SERVER_RUNTIME": "node", "SSR": false};
if (typeof window !== 'undefined') {
  const $public = {"NEXT_PUBLIC_BASE_CREATE_USER_CONTENT_URL":"https://raw.createusercontent.com","NEXT_PUBLIC_CREATE_API_BASE_URL":"https://api.createanything.com","NEXT_PUBLIC_CREATE_APP_URL":"https://e2ae5a6f-daff-4fa9-af37-1a35a98d1325.web.createdevserver.com","NEXT_PUBLIC_CREATE_BASE_URL":"https://www.createanything.com","NEXT_PUBLIC_CREATE_ENV":"DEVELOPMENT","NEXT_PUBLIC_CREATE_HOST":"e2ae5a6f-daff-4fa9-af37-1a35a98d1325.created.app","NEXT_PUBLIC_GOOGLE_MAPS_API_KEY":"AIzaSyC7GoMXod0iQii4GCmqQkha4tBz4YCRb2M","NEXT_PUBLIC_PROJECT_GROUP_ID":"e2ae5a6f-daff-4fa9-af37-1a35a98d1325"};
  globalThis.process ??= {};
  // Preserve any env vars set by other libraries
  const base = globalThis.process.env ?? {};
  globalThis.process.env = new Proxy(Object.assign({}, $public, base), {
    get(t, p) { return p in t ? t[p] : undefined; },
    has() { return true; }
  });
}
import RefreshRuntime from "/@id/__x00__virtual:react-router/hmr-runtime";const inWebWorker = typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope;let prevRefreshReg;let prevRefreshSig;if (import.meta.hot && !inWebWorker) {  if (!window.__vite_plugin_react_preamble_installed__) {    throw new Error(      "React Router Vite plugin can't detect preamble. Something is wrong."    );  }  prevRefreshReg = window.$RefreshReg$;  prevRefreshSig = window.$RefreshSig$;  window.$RefreshReg$ = (type, id) => {    RefreshRuntime.register(type, "/home/user/apps/web/src/app/root.tsx" + " " + id)  };  window.$RefreshSig$ = RefreshRuntime.createSignatureFunctionForTransform;}var _s = $RefreshSig$(),
  _s2 = $RefreshSig$(),
  _s3 = $RefreshSig$(),
  _s4 = $RefreshSig$(),
  _s5 = $RefreshSig$(),
  _s6 = $RefreshSig$(),
  _s7 = $RefreshSig$(),
  _s8 = $RefreshSig$();
import { withErrorBoundaryProps as _withErrorBoundaryProps, withComponentProps as _withComponentProps } from "/@id/__x00__virtual:react-router/with-props";
import "/@id/__x00__virtual:console-to-parent";
import CreatePolymorphicComponent from "/src/__create/PolymorphicComponent.tsx";
import { Links, Meta, Outlet, Scripts, ScrollRestoration, useAsyncError, useLocation, useRouteError } from "/node_modules/.vite/deps/react-router.js?v=69db5195";
import { useButton } from "/node_modules/.vite/deps/@react-aria_button.js?v=69db5195";
import __vite__cjsImport7_react from "/node_modules/.vite/deps/react.js?v=69db5195"; const useCallback = __vite__cjsImport7_react["useCallback"]; const useEffect = __vite__cjsImport7_react["useEffect"]; const useRef = __vite__cjsImport7_react["useRef"]; const useState = __vite__cjsImport7_react["useState"]; const Component = __vite__cjsImport7_react["Component"];
import "/src/app/global.css";
import { toPng } from "/node_modules/.vite/deps/html-to-image.js?v=69db5195";
import fetch from "/src/__create/fetch.ts";
import { SessionProvider } from "/node_modules/.vite/deps/@auth_create_react.js?v=69db5195";
import { useNavigate } from "/node_modules/.vite/deps/react-router.js?v=69db5195";
import { serializeError } from "/node_modules/.vite/deps/serialize-error.js?v=69db5195";
import { Toaster } from "/node_modules/.vite/deps/sonner.js?v=69db5195";
import { LoadFonts } from "/@id/virtual:load-fonts.jsx";
import { HotReloadIndicator } from "/src/__create/HotReload.tsx";
import { useSandboxStore } from "/src/__create/hmr-sandbox-store.ts";
import { useDevServerHeartbeat } from "/src/__create/useDevServerHeartbeat.ts";
import __vite__cjsImport19_react_jsxRuntime from "/node_modules/.vite/deps/react_jsx-runtime.js?v=69db5195"; const _jsx = __vite__cjsImport19_react_jsxRuntime["jsx"]; const _jsxs = __vite__cjsImport19_react_jsxRuntime["jsxs"]; const _Fragment = __vite__cjsImport19_react_jsxRuntime["Fragment"];
export const links = () => [];
if (globalThis.window && globalThis.window !== void 0) {
  globalThis.window.fetch = fetch;
}
const LoadFontsSSR = import.meta.env.SSR ? LoadFonts : null;
if (import.meta.hot) {
  import.meta.hot.on("update-font-links", urls => {
    for (const link of document.querySelectorAll("link[data-auto-font]")) {
      link.remove();
    }
    for (const url of urls) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = url;
      link.dataset.autoFont = "true";
      document.head.appendChild(link);
    }
  });
}
function SharedErrorBoundary({
  isOpen,
  children
}) {
  return /* @__PURE__ */_jsx(CreatePolymorphicComponent, {
    className: `fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-500 ease-out ${isOpen ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"}`,
    renderId: "render-6b571bef",
    as: "div",
    children: /* @__PURE__ */_jsx(CreatePolymorphicComponent, {
      className: "bg-[#18191B] text-[#F2F2F2] rounded-lg p-4 max-w-md w-full mx-4 shadow-lg",
      renderId: "render-a51a2f83",
      as: "div",
      children: /* @__PURE__ */_jsxs(CreatePolymorphicComponent, {
        className: "flex items-start gap-3",
        renderId: "render-c4bb6f9c",
        as: "div",
        children: [/* @__PURE__ */_jsx(CreatePolymorphicComponent, {
          className: "flex-shrink-0",
          renderId: "render-d96deccb",
          as: "div",
          children: /* @__PURE__ */_jsx(CreatePolymorphicComponent, {
            className: "w-8 h-8 bg-[#F2F2F2] rounded-full flex items-center justify-center",
            renderId: "render-7a4ddde7",
            as: "div",
            children: /* @__PURE__ */_jsx(CreatePolymorphicComponent, {
              className: "text-black text-[1.125rem] leading-none",
              renderId: "render-88c07897",
              as: "span",
              children: "!"
            })
          })
        }), /* @__PURE__ */_jsxs(CreatePolymorphicComponent, {
          className: "flex flex-col gap-2 flex-1",
          renderId: "render-9d9dab29",
          as: "div",
          children: [/* @__PURE__ */_jsxs(CreatePolymorphicComponent, {
            className: "flex flex-col gap-1",
            renderId: "render-2f2e544a",
            as: "div",
            children: [/* @__PURE__ */_jsx(CreatePolymorphicComponent, {
              className: "font-light text-[#F2F2F2] text-sm",
              renderId: "render-dc77bdfa",
              as: "p",
              children: "App Error Detected"
            }), /* @__PURE__ */_jsx(CreatePolymorphicComponent, {
              className: "text-[#959697] text-sm font-light",
              renderId: "render-ffe826ca",
              as: "p",
              children: "It looks like an error occurred while trying to use your app."
            })]
          }), children]
        })]
      })
    })
  });
}
_c = SharedErrorBoundary;
export const ErrorBoundary = _withErrorBoundaryProps(_c2 = function ErrorBoundary({
  error
}) {
  return /* @__PURE__ */_jsx(SharedErrorBoundary, {
    isOpen: true
  });
});
_c3 = ErrorBoundary;
function InternalErrorBoundary({
  error: errorArg
}) {
  _s();
  const routeError = useRouteError();
  const asyncError = useAsyncError();
  const error = errorArg ?? asyncError ?? routeError;
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    const animateTimer = setTimeout(() => setIsOpen(true), 100);
    return () => clearTimeout(animateTimer);
  }, []);
  const {
    buttonProps: showLogsButtonProps
  } = useButton({
    onPress: useCallback(() => {
      window.parent.postMessage({
        type: "sandbox:web:show-logs"
      }, "*");
    }, [])
  }, useRef(null));
  const {
    buttonProps: fixButtonProps
  } = useButton({
    onPress: useCallback(() => {
      window.parent.postMessage({
        type: "sandbox:web:fix",
        error: serializeError(error)
      }, "*");
      setIsOpen(false);
    }, [error]),
    isDisabled: !error
  }, useRef(null));
  const {
    buttonProps: copyButtonProps
  } = useButton({
    onPress: useCallback(() => {
      navigator.clipboard.writeText(JSON.stringify(serializeError(error)));
    }, [error])
  }, useRef(null));
  function isInIframe() {
    try {
      return window.parent !== window;
    } catch {
      return true;
    }
  }
  return /* @__PURE__ */_jsx(SharedErrorBoundary, {
    isOpen,
    children: isInIframe() ? /* @__PURE__ */_jsxs(CreatePolymorphicComponent, {
      className: "flex gap-2",
      renderId: "render-64466aa2",
      as: "div",
      children: [!!error && /* @__PURE__ */_jsx(CreatePolymorphicComponent, {
        className: "flex flex-row items-center justify-center gap-[4px] outline-none transition-colors rounded-[8px] border-[1px] bg-[#f9f9f9] hover:bg-[#dbdbdb] active:bg-[#c4c4c4] border-[#c4c4c4] text-[#18191B] text-sm px-[8px] py-[4px] cursor-pointer",
        type: "button",
        ...fixButtonProps,
        renderId: "render-b25105c8",
        as: "button",
        children: "Try to fix"
      }), /* @__PURE__ */_jsx(CreatePolymorphicComponent, {
        className: "flex flex-row items-center justify-center gap-[4px] outline-none transition-colors rounded-[8px] border-[1px] bg-[#2C2D2F] hover:bg-[#414243] active:bg-[#555658] border-[#414243] text-white text-sm px-[8px] py-[4px]",
        type: "button",
        ...showLogsButtonProps,
        renderId: "render-dcee3180",
        as: "button",
        children: "Show logs"
      })]
    }) : /* @__PURE__ */_jsx(CreatePolymorphicComponent, {
      className: "flex flex-row items-center justify-center gap-[4px] outline-none transition-colors rounded-[8px] border-[1px] bg-[#2C2D2F] hover:bg-[#414243] active:bg-[#555658] border-[#414243] text-white text-sm px-[8px] py-[4px] w-fit",
      type: "button",
      ...copyButtonProps,
      renderId: "render-de8400ec",
      as: "button",
      children: "Copy error"
    })
  });
}
_s(InternalErrorBoundary, "yezDJozrE4OBBrUvsKLo6EzK44U=", false, function () {
  return [useRouteError, useAsyncError, useButton, useButton, useButton];
});
_c4 = InternalErrorBoundary;
class ErrorBoundaryWrapper extends Component {
  state = {
    hasError: false,
    error: null
  };
  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      error
    };
  }
  componentDidCatch(error, info) {
    console.error(error, info);
  }
  render() {
    if (this.state.hasError) {
      return /* @__PURE__ */_jsx(InternalErrorBoundary, {
        error: this.state.error,
        params: {}
      });
    }
    return this.props.children;
  }
}
function LoaderWrapper({
  loader
}) {
  return /* @__PURE__ */_jsx(_Fragment, {
    children: loader()
  });
}
_c5 = LoaderWrapper;
export const ClientOnly = ({
  loader
}) => {
  _s2();
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);
  if (!isMounted) return null;
  return /* @__PURE__ */_jsx(ErrorBoundaryWrapper, {
    children: /* @__PURE__ */_jsx(LoaderWrapper, {
      loader
    })
  });
};
_s2(ClientOnly, "h7njlszr1nxUzrk46zHyBTBrvgI=");
_c6 = ClientOnly;
export function useHmrConnection() {
  _s3();
  const [connected, setConnected] = useState(() => !!import.meta.hot);
  useEffect(() => {
    if (!import.meta.hot) return;
    const onDisconnect = () => setConnected(false);
    const onConnect = () => setConnected(true);
    import.meta.hot.on("vite:ws:disconnect", onDisconnect);
    import.meta.hot.on("vite:ws:connect", onConnect);
    const onFullReload = () => setConnected(false);
    import.meta.hot.on("vite:beforeFullReload", onFullReload);
    return () => {
      import.meta.hot?.off("vite:ws:disconnect", onDisconnect);
      import.meta.hot?.off("vite:ws:connect", onConnect);
      import.meta.hot?.off("vite:beforeFullReload", onFullReload);
    };
  }, []);
  return connected;
}
_s3(useHmrConnection, "butPJRtt3YfBaevz/pv7/miBg3s=");
const healthyResponseType = "sandbox:web:healthcheck:response";
const useHandshakeParent = () => {
  _s4();
  const isHmrConnected = useHmrConnection();
  useEffect(() => {
    const healthyResponse = {
      type: healthyResponseType,
      healthy: isHmrConnected
    };
    const handleMessage = event => {
      if (event.data.type === "sandbox:web:healthcheck") {
        window.parent.postMessage(healthyResponse, "*");
      }
    };
    window.addEventListener("message", handleMessage);
    window.parent.postMessage(healthyResponse, "*");
    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, [isHmrConnected]);
};
_s4(useHandshakeParent, "arPQ+PIrC8lGzQpkvxu1LJie7lE=", false, function () {
  return [useHmrConnection];
});
const useCodeGen = () => {
  _s5();
  const {
    startCodeGen,
    setCodeGenGenerating,
    completeCodeGen,
    errorCodeGen,
    stopCodeGen
  } = useSandboxStore();
  useEffect(() => {
    const handleMessage = event => {
      const {
        type
      } = event.data;
      switch (type) {
        case "sandbox:web:codegen:started":
          startCodeGen();
          break;
        case "sandbox:web:codegen:generating":
          setCodeGenGenerating();
          break;
        case "sandbox:web:codegen:complete":
          completeCodeGen();
          break;
        case "sandbox:web:codegen:error":
          errorCodeGen();
          break;
        case "sandbox:web:codegen:stopped":
          stopCodeGen();
          break;
      }
    };
    window.addEventListener("message", handleMessage);
    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, [startCodeGen, setCodeGenGenerating, completeCodeGen, errorCodeGen, stopCodeGen]);
};
_s5(useCodeGen, "Yan7wFYouezS3Nypb3cc/P1Q8m8=", false, function () {
  return [useSandboxStore];
});
const useRefresh = () => {
  _s6();
  useEffect(() => {
    const handleMessage = event => {
      if (event.data.type === "sandbox:web:refresh:request") {
        setTimeout(() => {
          window.location.reload();
        }, 1e3);
        window.parent.postMessage({
          type: "sandbox:web:refresh:complete"
        }, "*");
      }
    };
    window.addEventListener("message", handleMessage);
    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, []);
};
_s6(useRefresh, "OD7bBpZva5O2jO+Puf00hKivP7c=");
const waitForScreenshotReady = async () => {
  const images = Array.from(document.images);
  await Promise.all([
  // make sure custom fonts are loaded
  "fonts" in document ? document.fonts.ready : Promise.resolve(), ...images.map(img => new Promise(resolve => {
    img.crossOrigin = "anonymous";
    if (img.complete) {
      resolve(true);
      return;
    }
    img.onload = () => resolve(true);
    img.onerror = () => resolve(true);
  }))]);
  await new Promise(resolve => setTimeout(resolve, 250));
};
export const useHandleScreenshotRequest = () => {
  _s7();
  useEffect(() => {
    const handleMessage = async event => {
      if (event.data.type === "sandbox:web:screenshot:request") {
        try {
          await waitForScreenshotReady();
          const width = window.innerWidth;
          const aspectRatio = 16 / 9;
          const height = Math.floor(width / aspectRatio);
          const dataUrl = await toPng(document.body, {
            cacheBust: true,
            skipFonts: false,
            width,
            height,
            style: {
              // force snapshot sizing
              width: `${width}px`,
              height: `${height}px`,
              margin: "0"
            }
          });
          window.parent.postMessage({
            type: "sandbox:web:screenshot:response",
            dataUrl
          }, "*");
        } catch (error) {
          window.parent.postMessage({
            type: "sandbox:web:screenshot:error",
            error: error instanceof Error ? error.message : String(error)
          }, "*");
        }
      }
    };
    window.addEventListener("message", handleMessage);
    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, []);
};
_s7(useHandleScreenshotRequest, "OD7bBpZva5O2jO+Puf00hKivP7c=");
export function Layout({
  children
}) {
  _s8();
  useHandshakeParent();
  useCodeGen();
  useRefresh();
  useHandleScreenshotRequest();
  useDevServerHeartbeat();
  const navigate = useNavigate();
  const location = useLocation();
  const pathname = location?.pathname;
  useEffect(() => {
    const handleMessage = event => {
      if (event.data.type === "sandbox:navigation") {
        navigate(event.data.pathname);
      }
    };
    window.addEventListener("message", handleMessage);
    window.parent.postMessage({
      type: "sandbox:web:ready"
    }, "*");
    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, [navigate]);
  useEffect(() => {
    if (pathname) {
      window.parent.postMessage({
        type: "sandbox:web:navigation",
        pathname
      }, "*");
    }
  }, [pathname]);
  return /* @__PURE__ */_jsxs("html", {
    lang: "en",
    children: [/* @__PURE__ */_jsxs("head", {
      children: [/* @__PURE__ */_jsx("meta", {
        charSet: "utf-8"
      }), /* @__PURE__ */_jsx("meta", {
        name: "viewport",
        content: "width=device-width, initial-scale=1"
      }), /* @__PURE__ */_jsx(Meta, {}), /* @__PURE__ */_jsx(Links, {}), /* @__PURE__ */_jsx("script", {
        type: "module",
        src: "/src/__create/dev-error-overlay.js"
      }), /* @__PURE__ */_jsx("link", {
        rel: "icon",
        href: "/src/__create/favicon.png"
      }), LoadFontsSSR ? /* @__PURE__ */_jsx(LoadFontsSSR, {}) : null]
    }), /* @__PURE__ */_jsxs("body", {
      children: [/* @__PURE__ */_jsx(ClientOnly, {
        loader: () => children
      }), /* @__PURE__ */_jsx(HotReloadIndicator, {}), /* @__PURE__ */_jsx(Toaster, {
        position: "bottom-right"
      }), /* @__PURE__ */_jsx(ScrollRestoration, {}), /* @__PURE__ */_jsx(Scripts, {}), /* @__PURE__ */_jsx("script", {
        src: "https://kit.fontawesome.com/2c15cc0cc7.js",
        crossOrigin: "anonymous",
        async: true
      })]
    })]
  });
}
_s8(Layout, "tn8stNE4DfUFnPdUQ1DBlZ2b3+Y=", false, function () {
  return [useHandshakeParent, useCodeGen, useRefresh, useHandleScreenshotRequest, useDevServerHeartbeat, useNavigate, useLocation];
});
_c7 = Layout;
export default _c9 = _withComponentProps(_c8 = function App() {
  return /* @__PURE__ */_jsx(SessionProvider, {
    children: /* @__PURE__ */_jsx(Outlet, {})
  });
});
var _c, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9;
$RefreshReg$(_c, "SharedErrorBoundary");
$RefreshReg$(_c2, "ErrorBoundary$_withErrorBoundaryProps");
$RefreshReg$(_c3, "ErrorBoundary");
$RefreshReg$(_c4, "InternalErrorBoundary");
$RefreshReg$(_c5, "LoaderWrapper");
$RefreshReg$(_c6, "ClientOnly");
$RefreshReg$(_c7, "Layout");
$RefreshReg$(_c8, "%default%$_withComponentProps");
$RefreshReg$(_c9, "%default%");
if (import.meta.hot && !inWebWorker) {
  window.$RefreshReg$ = prevRefreshReg;
  window.$RefreshSig$ = prevRefreshSig;
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/home/user/apps/web/src/app/root.tsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      "root" && window.__reactRouterRouteModuleUpdates.set("root", nextExports);
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate(currentExports, nextExports, ["clientAction","clientLoader","unstable_clientMiddleware","handle","meta","links","shouldRevalidate"]);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}
//# sourceMappingURL=data:application/json;base64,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Z0gsS0FBQSxzQkFBQWhILElBQUE7UUFBU2lILE1BQUk7UUFBNkNBLEdBQ3ZFakg7TUFBQSxFQUFNVixpQkFBSVUsSUFBQTtRQUFPVCxXQUFLO1FBQTZCQSxJQUNsRDJIO01BQ0csRUFDTjdJLGdDQUFBMkIsSUFBQSxDQUFBa0gsWUFBQTtJQUFBLEVBQUFwSCxpQkFDRUUsY0FBQ21IO01BQVVySCxRQUFDMkMsRUFBUUEsZ0JBQU0zQztRQUFXMkMsTUFDckN6QztNQUNRLEVBQUNvSCxpQkFBU3BILElBQUEsQ0FBQS9CLGtCQUFBLHNCQUFBK0IsSUFBQSxDQUFBakMsT0FBQTtRQUFnQnFKLFFBQ2xDcEg7TUFFQSxFQUFRaUgsaUJBQUlqSCxJQUFBLENBQUFoRCxpQkFBQSxzQkFBQWdELElBQUEsQ0FBQWpELE9BQUEsc0JBQUFpRCxJQUFBO1FBQTRDb0YsZ0RBQVk7UUFBWWlDLFdBQUs7UUFBR0EsS0FBQTtNQUNuRjtJQUNIO0VBRVY7QUFFQTtBQUFBQyxHQUFBLENBeER5QnhIO0VBQUFBLFFBRXZCaUUsa0JBQVcsRUFDWFEsWUFDQWdCLFlBQ0FwSCwwQkFBc0IsRUFDdEJBLHFCQUFpQk4sRUFDQVYsYUFDQXVILFdBQVUrQjtBQUFBQTtBQUFBQSxNQVJKM0c7QUF5RHZCLGVBQUF5SCxHQUFBLEdBQUFDLG1CQUFBLENBQUFDLEdBQUEsWUFDRXpILE1BQUNwQztFQUFlLE9BQUFrQyxlQUNkRSxvQkFBUztJQUNNRixRQUFBLGlCQUFBRSxJQUFBLENBQUEwSCxNQUFBO0VBRXJCIiwibmFtZXMiOlsiQ3JlYXRlUG9seW1vcnBoaWNDb21wb25lbnQiLCJTY3JpcHRzIiwiU2Nyb2xsUmVzdG9yYXRpb24iLCJ1c2VBc3luY0Vycm9yIiwidXNlQnV0dG9uIiwidXNlTG9jYXRpb24iLCJ1c2VSb3V0ZUVycm9yIiwidXNlQ2FsbGJhY2siLCJ1c2VFZmZlY3QiLCJ1c2VTdGF0ZSIsInVzZVJlZiIsIkNvbXBvbmVudCIsInRvUG5nIiwiZmV0Y2giLCJTZXNzaW9uUHJvdmlkZXIiLCJ1c2VOYXZpZ2F0ZSIsInNlcmlhbGl6ZUVycm9yIiwiVG9hc3RlciIsIkxvYWRGb250cyIsIkhvdFJlbG9hZEluZGljYXRvciIsInVzZVNhbmRib3hTdG9yZSIsInVzZURldlNlcnZlckhlYXJ0YmVhdCIsImpzeCIsIl9qc3hzIiwiRnJhZ21lbnQiLCJsaW5rcyIsIl9GcmFnbWVudCIsImdsb2JhbFRoaXMiLCJ3aW5kb3ciLCJpbXBvcnQiLCJob3QiLCJtZXRhIiwiZW52IiwiU1NSIiwib24iLCJsaW5rIiwicXVlcnlTZWxlY3RvckFsbCIsInJlbW92ZSIsImRvY3VtZW50IiwiY3JlYXRlRWxlbWVudCIsInJlbCIsImhyZWYiLCJ1cmwiLCJkYXRhc2V0IiwiYXV0b0ZvbnQiLCJoZWFkIiwiYXBwZW5kQ2hpbGQiLCJpc09wZW4iLCJjaGlsZHJlbiIsImNsYXNzTmFtZSIsIl9qc3giLCJyZW5kZXJJZCIsImFzIiwiX2MiLCJFcnJvckJvdW5kYXJ5IiwiX3dpdGhFcnJvckJvdW5kYXJ5UHJvcHMiLCJfYzIiLCJlcnJvciIsIlNoYXJlZEVycm9yQm91bmRhcnkiLCJfYzMiLCJlcnJvckFyZyIsIl9zIiwiYXN5bmNFcnJvciIsInNldElzT3BlbiIsInJvdXRlRXJyb3IiLCJhbmltYXRlVGltZXIiLCJjbGVhclRpbWVvdXQiLCJidXR0b25Qcm9wcyIsInNob3dMb2dzQnV0dG9uUHJvcHMiLCJvblByZXNzIiwicGFyZW50IiwicG9zdE1lc3NhZ2UiLCJ0eXBlIiwiZml4QnV0dG9uUHJvcHMiLCJpc0Rpc2FibGVkIiwiY29weUJ1dHRvblByb3BzIiwibmF2aWdhdG9yIiwiY2xpcGJvYXJkIiwid3JpdGVUZXh0IiwiSlNPTiIsInN0cmluZ2lmeSIsImlzSW5JZnJhbWUiLCJzdGF0ZSIsImhhc0Vycm9yIiwiZ2V0RGVyaXZlZFN0YXRlRnJvbUVycm9yIiwiY29tcG9uZW50RGlkQ2F0Y2giLCJjb25zb2xlIiwiaW5mbyIsInJlbmRlciIsInBhcmFtcyIsInByb3BzIiwibG9hZGVyIiwiX2M1IiwiX3MyIiwic2V0SXNNb3VudGVkIiwiaXNNb3VudGVkIiwiY29ubmVjdGVkIiwidXNlSG1yQ29ubmVjdGlvbiIsIl9zMyIsInNldENvbm5lY3RlZCIsIm9uRGlzY29ubmVjdCIsIm9uQ29ubmVjdCIsIm9uRnVsbFJlbG9hZCIsIm9mZiIsInVzZUhhbmRzaGFrZVBhcmVudCIsImlzSG1yQ29ubmVjdGVkIiwiaGVhbHRoeVJlc3BvbnNlIiwiaGVhbHRoeVJlc3BvbnNlVHlwZSIsImhlYWx0aHkiLCJldmVudCIsInJlbW92ZUV2ZW50TGlzdGVuZXIiLCJoYW5kbGVNZXNzYWdlIiwiX3M0IiwidXNlQ29kZUdlbiIsIl9zNSIsInN0YXJ0Q29kZUdlbiIsInNldENvZGVHZW5HZW5lcmF0aW5nIiwiY29tcGxldGVDb2RlR2VuIiwiZXJyb3JDb2RlR2VuIiwic3RvcENvZGVHZW4iLCJhZGRFdmVudExpc3RlbmVyIiwidXNlUmVmcmVzaCIsIl9zNiIsInNldFRpbWVvdXQiLCJsb2NhdGlvbiIsInJlbG9hZCIsIndhaXRGb3JTY3JlZW5zaG90UmVhZHkiLCJQcm9taXNlIiwiYWxsIiwiZnJvbSIsImltYWdlcyIsIm1hcCIsImltZyIsInJlc29sdmUiLCJjcm9zc09yaWdpbiIsImNvbXBsZXRlIiwib25lcnJvciIsInVzZUhhbmRsZVNjcmVlbnNob3RSZXF1ZXN0IiwiX3M3IiwiZGF0YSIsIndpZHRoIiwiaW5uZXJXaWR0aCIsImFzcGVjdFJhdGlvIiwiaGVpZ2h0IiwiTWF0aCIsImZsb29yIiwiZGF0YVVybCIsImNhY2hlQnVzdCIsImJvZHkiLCJza2lwRm9udHMiLCJzdHlsZSIsIm1hcmdpbiIsIkVycm9yIiwibWVzc2FnZSIsIlN0cmluZyIsInBhdGhuYW1lIiwibmF2aWdhdGUiLCJsYW5nIiwiY2hhclNldCIsIm5hbWUiLCJjb250ZW50IiwiTWV0YSIsIkxpbmtzIiwic3JjIiwiTG9hZEZvbnRzU1NSIiwiQ2xpZW50T25seSIsInBvc2l0aW9uIiwiYXN5bmMiLCJfczgiLCJfYzkiLCJfd2l0aENvbXBvbmVudFByb3BzIiwiX2M4IiwiT3V0bGV0Il0sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VzIjpbInJvb3QudHN4Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7XG4gIExpbmtzLFxuICBNZXRhLFxuICBPdXRsZXQsXG4gIFNjcmlwdHMsXG4gIFNjcm9sbFJlc3RvcmF0aW9uLFxuICB1c2VBc3luY0Vycm9yLFxuICB1c2VMb2NhdGlvbixcbiAgdXNlUm91dGVFcnJvcixcbn0gZnJvbSAncmVhY3Qtcm91dGVyJztcblxuaW1wb3J0IHsgdXNlQnV0dG9uIH0gZnJvbSAnQHJlYWN0LWFyaWEvYnV0dG9uJztcbmltcG9ydCB7XG4gIHVzZUNhbGxiYWNrLFxuICB1c2VFZmZlY3QsXG4gIHVzZVJlZixcbiAgdXNlU3RhdGUsXG4gIHR5cGUgUmVhY3ROb2RlLFxuICB0eXBlIEZDLFxuICBDb21wb25lbnQsXG59IGZyb20gJ3JlYWN0JztcbmltcG9ydCAnLi9nbG9iYWwuY3NzJztcblxuaW1wb3J0IHsgdG9QbmcgfSBmcm9tICdodG1sLXRvLWltYWdlJztcbmltcG9ydCBmZXRjaCBmcm9tICdAL19fY3JlYXRlL2ZldGNoJztcbi8vIEB0cy1pZ25vcmVcbmltcG9ydCB7IFNlc3Npb25Qcm92aWRlciB9IGZyb20gJ0BhdXRoL2NyZWF0ZS9yZWFjdCc7XG5pbXBvcnQgeyB1c2VOYXZpZ2F0ZSB9IGZyb20gJ3JlYWN0LXJvdXRlcic7XG5pbXBvcnQgeyBzZXJpYWxpemVFcnJvciB9IGZyb20gJ3NlcmlhbGl6ZS1lcnJvcic7XG5pbXBvcnQgeyBUb2FzdGVyIH0gZnJvbSAnc29ubmVyJztcbi8vIEB0cy1pZ25vcmVcbmltcG9ydCB7IExvYWRGb250cyB9IGZyb20gJ3ZpcnR1YWw6bG9hZC1mb250cy5qc3gnO1xuaW1wb3J0IHsgSG90UmVsb2FkSW5kaWNhdG9yIH0gZnJvbSAnLi4vX19jcmVhdGUvSG90UmVsb2FkJztcbmltcG9ydCB7IHVzZVNhbmRib3hTdG9yZSB9IGZyb20gJy4uL19fY3JlYXRlL2htci1zYW5kYm94LXN0b3JlJztcbmltcG9ydCB0eXBlIHsgUm91dGUgfSBmcm9tICcuLyt0eXBlcy9yb290JztcbmltcG9ydCB7IHVzZURldlNlcnZlckhlYXJ0YmVhdCB9IGZyb20gJy4uL19fY3JlYXRlL3VzZURldlNlcnZlckhlYXJ0YmVhdCc7XG5cbmV4cG9ydCBjb25zdCBsaW5rcyA9ICgpID0+IFtdO1xuXG5pZiAoZ2xvYmFsVGhpcy53aW5kb3cgJiYgZ2xvYmFsVGhpcy53aW5kb3cgIT09IHVuZGVmaW5lZCkge1xuICBnbG9iYWxUaGlzLndpbmRvdy5mZXRjaCA9IGZldGNoO1xufVxuXG5jb25zdCBMb2FkRm9udHNTU1IgPSBpbXBvcnQubWV0YS5lbnYuU1NSID8gTG9hZEZvbnRzIDogbnVsbDtcbmlmIChpbXBvcnQubWV0YS5ob3QpIHtcbiAgaW1wb3J0Lm1ldGEuaG90Lm9uKCd1cGRhdGUtZm9udC1saW5rcycsICh1cmxzOiBzdHJpbmdbXSkgPT4ge1xuICAgIC8vIHJlbW92ZSBvbGQgZm9udCBsaW5rc1xuICAgIGZvciAoY29uc3QgbGluayBvZiBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKCdsaW5rW2RhdGEtYXV0by1mb250XScpKSB7XG4gICAgICBsaW5rLnJlbW92ZSgpO1xuICAgIH1cblxuICAgIC8vIGFkZCBuZXcgb25lc1xuICAgIGZvciAoY29uc3QgdXJsIG9mIHVybHMpIHtcbiAgICAgIGNvbnN0IGxpbmsgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdsaW5rJyk7XG4gICAgICBsaW5rLnJlbCA9ICdzdHlsZXNoZWV0JztcbiAgICAgIGxpbmsuaHJlZiA9IHVybDtcbiAgICAgIGxpbmsuZGF0YXNldC5hdXRvRm9udCA9ICd0cnVlJztcbiAgICAgIGRvY3VtZW50LmhlYWQuYXBwZW5kQ2hpbGQobGluayk7XG4gICAgfVxuICB9KTtcbn1cblxuZnVuY3Rpb24gU2hhcmVkRXJyb3JCb3VuZGFyeSh7XG4gIGlzT3BlbixcbiAgY2hpbGRyZW4sXG59OiB7XG4gIGlzT3BlbjogYm9vbGVhbjtcbiAgY2hpbGRyZW4/OiBSZWFjdE5vZGU7XG59KTogUmVhY3QuUmVhY3RFbGVtZW50IHtcbiAgcmV0dXJuIChcbiAgICA8ZGl2XG4gICAgICBjbGFzc05hbWU9e2BmaXhlZCBib3R0b20tNCBsZWZ0LTEvMiB0cmFuc2Zvcm0gLXRyYW5zbGF0ZS14LTEvMiB6LTUwIHRyYW5zaXRpb24tYWxsIGR1cmF0aW9uLTUwMCBlYXNlLW91dCAke1xuICAgICAgICBpc09wZW4gPyAndHJhbnNsYXRlLXktMCBvcGFjaXR5LTEwMCcgOiAndHJhbnNsYXRlLXktZnVsbCBvcGFjaXR5LTAnXG4gICAgICB9YH1cbiAgICA+XG4gICAgICA8ZGl2IGNsYXNzTmFtZT1cImJnLVsjMTgxOTFCXSB0ZXh0LVsjRjJGMkYyXSByb3VuZGVkLWxnIHAtNCBtYXgtdy1tZCB3LWZ1bGwgbXgtNCBzaGFkb3ctbGdcIj5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJmbGV4IGl0ZW1zLXN0YXJ0IGdhcC0zXCI+XG4gICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJmbGV4LXNocmluay0wXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cInctOCBoLTggYmctWyNGMkYyRjJdIHJvdW5kZWQtZnVsbCBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlclwiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJ0ZXh0LWJsYWNrIHRleHQtWzEuMTI1cmVtXSBsZWFkaW5nLW5vbmVcIj4hPC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImZsZXggZmxleC1jb2wgZ2FwLTIgZmxleC0xXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImZsZXggZmxleC1jb2wgZ2FwLTFcIj5cbiAgICAgICAgICAgICAgPHAgY2xhc3NOYW1lPVwiZm9udC1saWdodCB0ZXh0LVsjRjJGMkYyXSB0ZXh0LXNtXCI+QXBwIEVycm9yIERldGVjdGVkPC9wPlxuICAgICAgICAgICAgICA8cCBjbGFzc05hbWU9XCJ0ZXh0LVsjOTU5Njk3XSB0ZXh0LXNtIGZvbnQtbGlnaHRcIj5cbiAgICAgICAgICAgICAgICBJdCBsb29rcyBsaWtlIGFuIGVycm9yIG9jY3VycmVkIHdoaWxlIHRyeWluZyB0byB1c2UgeW91ciBhcHAuXG4gICAgICAgICAgICAgIDwvcD5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAge2NoaWxkcmVufVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuICApO1xufVxuXG4vKipcbiAqIE5PVEU6IHdlIGhhdmUgYSBzaGFyZWQgZXJyb3IgYm91bmRhcnkgZm9yIHRoZSBhcHAsIGJ1dCB0aGVuIHdlIGFsc28gZXhwb3NlXG4gKiB0aGlzIGluIGNhc2Ugc29tZXRoaW5nIGdvZXMgd3Jvbmcgb3V0c2lkZSBvZiB0aGUgbm9ybWFsIHVzZXIncyBhcHAgZmxvdy5cbiAqIFJlYWN0LXJvdXRlciB3aWxsIG1vdW50IHRoaXMgb25lXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBFcnJvckJvdW5kYXJ5KHsgZXJyb3IgfTogUm91dGUuRXJyb3JCb3VuZGFyeVByb3BzKSB7XG4gIHJldHVybiA8U2hhcmVkRXJyb3JCb3VuZGFyeSBpc09wZW49e3RydWV9IC8+O1xufVxuXG5mdW5jdGlvbiBJbnRlcm5hbEVycm9yQm91bmRhcnkoeyBlcnJvcjogZXJyb3JBcmcgfTogUm91dGUuRXJyb3JCb3VuZGFyeVByb3BzKSB7XG4gIGNvbnN0IHJvdXRlRXJyb3IgPSB1c2VSb3V0ZUVycm9yKCk7XG4gIGNvbnN0IGFzeW5jRXJyb3IgPSB1c2VBc3luY0Vycm9yKCk7XG4gIGNvbnN0IGVycm9yID0gZXJyb3JBcmcgPz8gYXN5bmNFcnJvciA/PyByb3V0ZUVycm9yO1xuICBjb25zdCBbaXNPcGVuLCBzZXRJc09wZW5dID0gdXNlU3RhdGUoZmFsc2UpO1xuXG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgY29uc3QgYW5pbWF0ZVRpbWVyID0gc2V0VGltZW91dCgoKSA9PiBzZXRJc09wZW4odHJ1ZSksIDEwMCk7XG4gICAgcmV0dXJuICgpID0+IGNsZWFyVGltZW91dChhbmltYXRlVGltZXIpO1xuICB9LCBbXSk7XG4gIGNvbnN0IHsgYnV0dG9uUHJvcHM6IHNob3dMb2dzQnV0dG9uUHJvcHMgfSA9IHVzZUJ1dHRvbihcbiAgICB7XG4gICAgICBvblByZXNzOiB1c2VDYWxsYmFjaygoKSA9PiB7XG4gICAgICAgIHdpbmRvdy5wYXJlbnQucG9zdE1lc3NhZ2UoXG4gICAgICAgICAge1xuICAgICAgICAgICAgdHlwZTogJ3NhbmRib3g6d2ViOnNob3ctbG9ncycsXG4gICAgICAgICAgfSxcbiAgICAgICAgICAnKidcbiAgICAgICAgKTtcbiAgICAgIH0sIFtdKSxcbiAgICB9LFxuICAgIHVzZVJlZjxIVE1MQnV0dG9uRWxlbWVudD4obnVsbClcbiAgKTtcbiAgY29uc3QgeyBidXR0b25Qcm9wczogZml4QnV0dG9uUHJvcHMgfSA9IHVzZUJ1dHRvbihcbiAgICB7XG4gICAgICBvblByZXNzOiB1c2VDYWxsYmFjaygoKSA9PiB7XG4gICAgICAgIHdpbmRvdy5wYXJlbnQucG9zdE1lc3NhZ2UoXG4gICAgICAgICAge1xuICAgICAgICAgICAgdHlwZTogJ3NhbmRib3g6d2ViOmZpeCcsXG4gICAgICAgICAgICBlcnJvcjogc2VyaWFsaXplRXJyb3IoZXJyb3IpLFxuICAgICAgICAgIH0sXG4gICAgICAgICAgJyonXG4gICAgICAgICk7XG4gICAgICAgIHNldElzT3BlbihmYWxzZSk7XG4gICAgICB9LCBbZXJyb3JdKSxcbiAgICAgIGlzRGlzYWJsZWQ6ICFlcnJvcixcbiAgICB9LFxuICAgIHVzZVJlZjxIVE1MQnV0dG9uRWxlbWVudD4obnVsbClcbiAgKTtcbiAgY29uc3QgeyBidXR0b25Qcm9wczogY29weUJ1dHRvblByb3BzIH0gPSB1c2VCdXR0b24oXG4gICAge1xuICAgICAgb25QcmVzczogdXNlQ2FsbGJhY2soKCkgPT4ge1xuICAgICAgICBuYXZpZ2F0b3IuY2xpcGJvYXJkLndyaXRlVGV4dChKU09OLnN0cmluZ2lmeShzZXJpYWxpemVFcnJvcihlcnJvcikpKTtcbiAgICAgIH0sIFtlcnJvcl0pLFxuICAgIH0sXG4gICAgdXNlUmVmPEhUTUxCdXR0b25FbGVtZW50PihudWxsKVxuICApO1xuXG4gIGZ1bmN0aW9uIGlzSW5JZnJhbWUoKSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiB3aW5kb3cucGFyZW50ICE9PSB3aW5kb3c7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gIH1cbiAgcmV0dXJuIChcbiAgICA8U2hhcmVkRXJyb3JCb3VuZGFyeSBpc09wZW49e2lzT3Blbn0+XG4gICAgICB7aXNJbklmcmFtZSgpID8gKFxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImZsZXggZ2FwLTJcIj5cbiAgICAgICAgICB7ISFlcnJvciAmJiAoXG4gICAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICAgIGNsYXNzTmFtZT1cImZsZXggZmxleC1yb3cgaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIGdhcC1bNHB4XSBvdXRsaW5lLW5vbmUgdHJhbnNpdGlvbi1jb2xvcnMgcm91bmRlZC1bOHB4XSBib3JkZXItWzFweF0gYmctWyNmOWY5ZjldIGhvdmVyOmJnLVsjZGJkYmRiXSBhY3RpdmU6YmctWyNjNGM0YzRdIGJvcmRlci1bI2M0YzRjNF0gdGV4dC1bIzE4MTkxQl0gdGV4dC1zbSBweC1bOHB4XSBweS1bNHB4XSBjdXJzb3ItcG9pbnRlclwiXG4gICAgICAgICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICAgICAgICB7Li4uZml4QnV0dG9uUHJvcHN9XG4gICAgICAgICAgICA+XG4gICAgICAgICAgICAgIFRyeSB0byBmaXhcbiAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICl9XG5cbiAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICBjbGFzc05hbWU9XCJmbGV4IGZsZXgtcm93IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciBnYXAtWzRweF0gb3V0bGluZS1ub25lIHRyYW5zaXRpb24tY29sb3JzIHJvdW5kZWQtWzhweF0gYm9yZGVyLVsxcHhdIGJnLVsjMkMyRDJGXSBob3ZlcjpiZy1bIzQxNDI0M10gYWN0aXZlOmJnLVsjNTU1NjU4XSBib3JkZXItWyM0MTQyNDNdIHRleHQtd2hpdGUgdGV4dC1zbSBweC1bOHB4XSBweS1bNHB4XVwiXG4gICAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAgIHsuLi5zaG93TG9nc0J1dHRvblByb3BzfVxuICAgICAgICAgID5cbiAgICAgICAgICAgIFNob3cgbG9nc1xuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICkgOiAoXG4gICAgICAgIDxidXR0b25cbiAgICAgICAgICBjbGFzc05hbWU9XCJmbGV4IGZsZXgtcm93IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciBnYXAtWzRweF0gb3V0bGluZS1ub25lIHRyYW5zaXRpb24tY29sb3JzIHJvdW5kZWQtWzhweF0gYm9yZGVyLVsxcHhdIGJnLVsjMkMyRDJGXSBob3ZlcjpiZy1bIzQxNDI0M10gYWN0aXZlOmJnLVsjNTU1NjU4XSBib3JkZXItWyM0MTQyNDNdIHRleHQtd2hpdGUgdGV4dC1zbSBweC1bOHB4XSBweS1bNHB4XSB3LWZpdFwiXG4gICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgey4uLmNvcHlCdXR0b25Qcm9wc31cbiAgICAgICAgPlxuICAgICAgICAgIENvcHkgZXJyb3JcbiAgICAgICAgPC9idXR0b24+XG4gICAgICApfVxuICAgIDwvU2hhcmVkRXJyb3JCb3VuZGFyeT5cbiAgKTtcbn1cblxudHlwZSBFcnJvckJvdW5kYXJ5UHJvcHMgPSB7XG4gIGNoaWxkcmVuOiBSZWFjdC5SZWFjdE5vZGU7XG59O1xuXG50eXBlIEVycm9yQm91bmRhcnlTdGF0ZSA9IHsgaGFzRXJyb3I6IGJvb2xlYW47IGVycm9yOiB1bmtub3duIHwgbnVsbCB9O1xuXG5jbGFzcyBFcnJvckJvdW5kYXJ5V3JhcHBlciBleHRlbmRzIENvbXBvbmVudDxFcnJvckJvdW5kYXJ5UHJvcHMsIEVycm9yQm91bmRhcnlTdGF0ZT4ge1xuICBzdGF0ZTogRXJyb3JCb3VuZGFyeVN0YXRlID0geyBoYXNFcnJvcjogZmFsc2UsIGVycm9yOiBudWxsIH07XG5cbiAgc3RhdGljIGdldERlcml2ZWRTdGF0ZUZyb21FcnJvcihlcnJvcjogdW5rbm93bik6IEVycm9yQm91bmRhcnlTdGF0ZSB7XG4gICAgcmV0dXJuIHsgaGFzRXJyb3I6IHRydWUsIGVycm9yIH07XG4gIH1cblxuICBjb21wb25lbnREaWRDYXRjaChlcnJvcjogdW5rbm93biwgaW5mbzogdW5rbm93bikge1xuICAgIGNvbnNvbGUuZXJyb3IoZXJyb3IsIGluZm8pO1xuICB9XG5cbiAgcmVuZGVyKCkge1xuICAgIGlmICh0aGlzLnN0YXRlLmhhc0Vycm9yKSB7XG4gICAgICByZXR1cm4gPEludGVybmFsRXJyb3JCb3VuZGFyeSBlcnJvcj17dGhpcy5zdGF0ZS5lcnJvcn0gcGFyYW1zPXt7fX0gLz47XG4gICAgfVxuICAgIHJldHVybiB0aGlzLnByb3BzLmNoaWxkcmVuO1xuICB9XG59XG5cbmZ1bmN0aW9uIExvYWRlcldyYXBwZXIoeyBsb2FkZXIgfTogeyBsb2FkZXI6ICgpID0+IFJlYWN0LlJlYWN0Tm9kZSB9KSB7XG4gIHJldHVybiA8Pntsb2FkZXIoKX08Lz47XG59XG5cbnR5cGUgQ2xpZW50T25seVByb3BzID0ge1xuICBsb2FkZXI6ICgpID0+IFJlYWN0LlJlYWN0Tm9kZTtcbn07XG5cbmV4cG9ydCBjb25zdCBDbGllbnRPbmx5OiBSZWFjdC5GQzxDbGllbnRPbmx5UHJvcHM+ID0gKHsgbG9hZGVyIH0pID0+IHtcbiAgY29uc3QgW2lzTW91bnRlZCwgc2V0SXNNb3VudGVkXSA9IHVzZVN0YXRlKGZhbHNlKTtcblxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIHNldElzTW91bnRlZCh0cnVlKTtcbiAgfSwgW10pO1xuXG4gIGlmICghaXNNb3VudGVkKSByZXR1cm4gbnVsbDtcblxuICByZXR1cm4gKFxuICAgIDxFcnJvckJvdW5kYXJ5V3JhcHBlcj5cbiAgICAgIDxMb2FkZXJXcmFwcGVyIGxvYWRlcj17bG9hZGVyfSAvPlxuICAgIDwvRXJyb3JCb3VuZGFyeVdyYXBwZXI+XG4gICk7XG59O1xuXG4vKipcbiAqIHVzZUhtckNvbm5lY3Rpb24oKVxuICogLS0tLS0tLS0tLS0tLS0tLS0tXG4gKiDigKIgYHRydWVgICDihpIgSE1SIHNvY2tldCBpcyBoZWFsdGh5XG4gKiDigKIgYGZhbHNlYCDihpIgc29ja2V0IGxvc3QgKFZpdGUgaXMgcG9sbGluZyAvIG1heSBhdXRv4oCRcmVsb2FkIHNvb24pXG4gKlxuICogV29ya3Mgb25seSBpbiBkZXY7IGluIHByb2QgaXQgYWx3YXlzIHJldHVybnMgYHRydWVgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlSG1yQ29ubmVjdGlvbigpOiBib29sZWFuIHtcbiAgY29uc3QgW2Nvbm5lY3RlZCwgc2V0Q29ubmVjdGVkXSA9IHVzZVN0YXRlKCgpID0+ICEhaW1wb3J0Lm1ldGEuaG90KTtcblxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIC8vIE5vIEhNUiBvYmplY3Qgb3V0c2lkZSBkZXYgYnVpbGRzXG4gICAgaWYgKCFpbXBvcnQubWV0YS5ob3QpIHJldHVybjtcblxuICAgIC8qKiBGaXJlZCB0aGUgbW9tZW50IHRoZSBXUyBjbG9zZXMgdW5leHBlY3RlZGx5ICovXG4gICAgY29uc3Qgb25EaXNjb25uZWN0ID0gKCkgPT4gc2V0Q29ubmVjdGVkKGZhbHNlKTtcbiAgICAvKiogRmlyZWQgZXZlcnkgdGltZSB0aGUgV1MgKHJl4oCRKW9wZW5zICovXG4gICAgY29uc3Qgb25Db25uZWN0ID0gKCkgPT4gc2V0Q29ubmVjdGVkKHRydWUpO1xuXG4gICAgaW1wb3J0Lm1ldGEuaG90Lm9uKCd2aXRlOndzOmRpc2Nvbm5lY3QnLCBvbkRpc2Nvbm5lY3QpO1xuICAgIGltcG9ydC5tZXRhLmhvdC5vbigndml0ZTp3czpjb25uZWN0Jywgb25Db25uZWN0KTtcblxuICAgIC8vIE9wdGlvbmFsOiBjYXRjaCB0aGUg4oCcYWJvdXQgdG8gZnVsbOKAkXJlbG9hZOKAnSBldmVudCBhcyBhIGxhc3QgcmVzb3J0XG4gICAgY29uc3Qgb25GdWxsUmVsb2FkID0gKCkgPT4gc2V0Q29ubmVjdGVkKGZhbHNlKTtcbiAgICBpbXBvcnQubWV0YS5ob3Qub24oJ3ZpdGU6YmVmb3JlRnVsbFJlbG9hZCcsIG9uRnVsbFJlbG9hZCk7XG5cbiAgICByZXR1cm4gKCkgPT4ge1xuICAgICAgaW1wb3J0Lm1ldGEuaG90Py5vZmYoJ3ZpdGU6d3M6ZGlzY29ubmVjdCcsIG9uRGlzY29ubmVjdCk7XG4gICAgICBpbXBvcnQubWV0YS5ob3Q/Lm9mZigndml0ZTp3czpjb25uZWN0Jywgb25Db25uZWN0KTtcbiAgICAgIGltcG9ydC5tZXRhLmhvdD8ub2ZmKCd2aXRlOmJlZm9yZUZ1bGxSZWxvYWQnLCBvbkZ1bGxSZWxvYWQpO1xuICAgIH07XG4gIH0sIFtdKTtcblxuICByZXR1cm4gY29ubmVjdGVkO1xufVxuXG5jb25zdCBoZWFsdGh5UmVzcG9uc2VUeXBlID0gJ3NhbmRib3g6d2ViOmhlYWx0aGNoZWNrOnJlc3BvbnNlJztcbmNvbnN0IHVzZUhhbmRzaGFrZVBhcmVudCA9ICgpID0+IHtcbiAgY29uc3QgaXNIbXJDb25uZWN0ZWQgPSB1c2VIbXJDb25uZWN0aW9uKCk7XG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgY29uc3QgaGVhbHRoeVJlc3BvbnNlID0ge1xuICAgICAgdHlwZTogaGVhbHRoeVJlc3BvbnNlVHlwZSxcbiAgICAgIGhlYWx0aHk6IGlzSG1yQ29ubmVjdGVkLFxuICAgIH07XG4gICAgY29uc3QgaGFuZGxlTWVzc2FnZSA9IChldmVudDogTWVzc2FnZUV2ZW50KSA9PiB7XG4gICAgICBpZiAoZXZlbnQuZGF0YS50eXBlID09PSAnc2FuZGJveDp3ZWI6aGVhbHRoY2hlY2snKSB7XG4gICAgICAgIHdpbmRvdy5wYXJlbnQucG9zdE1lc3NhZ2UoaGVhbHRoeVJlc3BvbnNlLCAnKicpO1xuICAgICAgfVxuICAgIH07XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ21lc3NhZ2UnLCBoYW5kbGVNZXNzYWdlKTtcbiAgICAvLyBJbW1lZGlhdGVseSByZXNwb25kIHRvIHRoZSBwYXJlbnQgd2luZG93IHdpdGggYSBoZWFsdGh5IHJlc3BvbnNlIGluXG4gICAgLy8gY2FzZSB3ZSBtaXNzZWQgdGhlIGhlYWx0aGNoZWNrIG1lc3NhZ2VcbiAgICB3aW5kb3cucGFyZW50LnBvc3RNZXNzYWdlKGhlYWx0aHlSZXNwb25zZSwgJyonKTtcbiAgICByZXR1cm4gKCkgPT4ge1xuICAgICAgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ21lc3NhZ2UnLCBoYW5kbGVNZXNzYWdlKTtcbiAgICB9O1xuICB9LCBbaXNIbXJDb25uZWN0ZWRdKTtcbn07XG5cbmNvbnN0IHVzZUNvZGVHZW4gPSAoKSA9PiB7XG4gIGNvbnN0IHsgc3RhcnRDb2RlR2VuLCBzZXRDb2RlR2VuR2VuZXJhdGluZywgY29tcGxldGVDb2RlR2VuLCBlcnJvckNvZGVHZW4sIHN0b3BDb2RlR2VuIH0gPVxuICAgIHVzZVNhbmRib3hTdG9yZSgpO1xuXG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgY29uc3QgaGFuZGxlTWVzc2FnZSA9IChldmVudDogTWVzc2FnZUV2ZW50KSA9PiB7XG4gICAgICBjb25zdCB7IHR5cGUgfSA9IGV2ZW50LmRhdGE7XG5cbiAgICAgIHN3aXRjaCAodHlwZSkge1xuICAgICAgICBjYXNlICdzYW5kYm94OndlYjpjb2RlZ2VuOnN0YXJ0ZWQnOlxuICAgICAgICAgIHN0YXJ0Q29kZUdlbigpO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICBjYXNlICdzYW5kYm94OndlYjpjb2RlZ2VuOmdlbmVyYXRpbmcnOlxuICAgICAgICAgIHNldENvZGVHZW5HZW5lcmF0aW5nKCk7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIGNhc2UgJ3NhbmRib3g6d2ViOmNvZGVnZW46Y29tcGxldGUnOlxuICAgICAgICAgIGNvbXBsZXRlQ29kZUdlbigpO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICBjYXNlICdzYW5kYm94OndlYjpjb2RlZ2VuOmVycm9yJzpcbiAgICAgICAgICBlcnJvckNvZGVHZW4oKTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgY2FzZSAnc2FuZGJveDp3ZWI6Y29kZWdlbjpzdG9wcGVkJzpcbiAgICAgICAgICBzdG9wQ29kZUdlbigpO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgIH07XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ21lc3NhZ2UnLCBoYW5kbGVNZXNzYWdlKTtcbiAgICByZXR1cm4gKCkgPT4ge1xuICAgICAgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ21lc3NhZ2UnLCBoYW5kbGVNZXNzYWdlKTtcbiAgICB9O1xuICB9LCBbc3RhcnRDb2RlR2VuLCBzZXRDb2RlR2VuR2VuZXJhdGluZywgY29tcGxldGVDb2RlR2VuLCBlcnJvckNvZGVHZW4sIHN0b3BDb2RlR2VuXSk7XG59O1xuXG5jb25zdCB1c2VSZWZyZXNoID0gKCkgPT4ge1xuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IGhhbmRsZU1lc3NhZ2UgPSAoZXZlbnQ6IE1lc3NhZ2VFdmVudCkgPT4ge1xuICAgICAgaWYgKGV2ZW50LmRhdGEudHlwZSA9PT0gJ3NhbmRib3g6d2ViOnJlZnJlc2g6cmVxdWVzdCcpIHtcbiAgICAgICAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgICAgd2luZG93LmxvY2F0aW9uLnJlbG9hZCgpO1xuICAgICAgICB9LCAxMDAwKTtcbiAgICAgICAgd2luZG93LnBhcmVudC5wb3N0TWVzc2FnZSh7IHR5cGU6ICdzYW5kYm94OndlYjpyZWZyZXNoOmNvbXBsZXRlJyB9LCAnKicpO1xuICAgICAgfVxuICAgIH07XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ21lc3NhZ2UnLCBoYW5kbGVNZXNzYWdlKTtcbiAgICByZXR1cm4gKCkgPT4ge1xuICAgICAgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ21lc3NhZ2UnLCBoYW5kbGVNZXNzYWdlKTtcbiAgICB9O1xuICB9LCBbXSk7XG59O1xuXG5jb25zdCB3YWl0Rm9yU2NyZWVuc2hvdFJlYWR5ID0gYXN5bmMgKCkgPT4ge1xuICBjb25zdCBpbWFnZXMgPSBBcnJheS5mcm9tKGRvY3VtZW50LmltYWdlcyk7XG5cbiAgYXdhaXQgUHJvbWlzZS5hbGwoW1xuICAgIC8vIG1ha2Ugc3VyZSBjdXN0b20gZm9udHMgYXJlIGxvYWRlZFxuICAgICdmb250cycgaW4gZG9jdW1lbnQgPyBkb2N1bWVudC5mb250cy5yZWFkeSA6IFByb21pc2UucmVzb2x2ZSgpLFxuICAgIC4uLmltYWdlcy5tYXAoXG4gICAgICAoaW1nKSA9PlxuICAgICAgICBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4ge1xuICAgICAgICAgIGltZy5jcm9zc09yaWdpbiA9ICdhbm9ueW1vdXMnO1xuICAgICAgICAgIGlmIChpbWcuY29tcGxldGUpIHtcbiAgICAgICAgICAgIHJlc29sdmUodHJ1ZSk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICAgICAgICAgIGltZy5vbmxvYWQgPSAoKSA9PiByZXNvbHZlKHRydWUpO1xuICAgICAgICAgIGltZy5vbmVycm9yID0gKCkgPT4gcmVzb2x2ZSh0cnVlKTtcbiAgICAgICAgfSlcbiAgICApLFxuICBdKTtcblxuICAvLyBzbWFsbCBidWZmZXIgdG8gZW5zdXJlIHJlbmRlcmluZyBpcyBzdGFibGVcbiAgYXdhaXQgbmV3IFByb21pc2UoKHJlc29sdmUpID0+IHNldFRpbWVvdXQocmVzb2x2ZSwgMjUwKSk7XG59O1xuXG5leHBvcnQgY29uc3QgdXNlSGFuZGxlU2NyZWVuc2hvdFJlcXVlc3QgPSAoKSA9PiB7XG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgY29uc3QgaGFuZGxlTWVzc2FnZSA9IGFzeW5jIChldmVudDogTWVzc2FnZUV2ZW50KSA9PiB7XG4gICAgICBpZiAoZXZlbnQuZGF0YS50eXBlID09PSAnc2FuZGJveDp3ZWI6c2NyZWVuc2hvdDpyZXF1ZXN0Jykge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGF3YWl0IHdhaXRGb3JTY3JlZW5zaG90UmVhZHkoKTtcblxuICAgICAgICAgIGNvbnN0IHdpZHRoID0gd2luZG93LmlubmVyV2lkdGg7XG4gICAgICAgICAgY29uc3QgYXNwZWN0UmF0aW8gPSAxNiAvIDk7XG4gICAgICAgICAgY29uc3QgaGVpZ2h0ID0gTWF0aC5mbG9vcih3aWR0aCAvIGFzcGVjdFJhdGlvKTtcblxuICAgICAgICAgIC8vIGh0bWwtdG8taW1hZ2UgYWxyZWFkeSBoYW5kbGVzIENPUlMsIGZvbnRzLCBhbmQgQ1NTIGlubGluaW5nXG4gICAgICAgICAgY29uc3QgZGF0YVVybCA9IGF3YWl0IHRvUG5nKGRvY3VtZW50LmJvZHksIHtcbiAgICAgICAgICAgIGNhY2hlQnVzdDogdHJ1ZSxcbiAgICAgICAgICAgIHNraXBGb250czogZmFsc2UsXG4gICAgICAgICAgICB3aWR0aCxcbiAgICAgICAgICAgIGhlaWdodCxcbiAgICAgICAgICAgIHN0eWxlOiB7XG4gICAgICAgICAgICAgIC8vIGZvcmNlIHNuYXBzaG90IHNpemluZ1xuICAgICAgICAgICAgICB3aWR0aDogYCR7d2lkdGh9cHhgLFxuICAgICAgICAgICAgICBoZWlnaHQ6IGAke2hlaWdodH1weGAsXG4gICAgICAgICAgICAgIG1hcmdpbjogJzAnLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICB9KTtcblxuICAgICAgICAgIHdpbmRvdy5wYXJlbnQucG9zdE1lc3NhZ2UoeyB0eXBlOiAnc2FuZGJveDp3ZWI6c2NyZWVuc2hvdDpyZXNwb25zZScsIGRhdGFVcmwgfSwgJyonKTtcbiAgICAgICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgICAgICB3aW5kb3cucGFyZW50LnBvc3RNZXNzYWdlKFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICB0eXBlOiAnc2FuZGJveDp3ZWI6c2NyZWVuc2hvdDplcnJvcicsXG4gICAgICAgICAgICAgIGVycm9yOiBlcnJvciBpbnN0YW5jZW9mIEVycm9yID8gZXJyb3IubWVzc2FnZSA6IFN0cmluZyhlcnJvciksXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgJyonXG4gICAgICAgICAgKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH07XG5cbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcignbWVzc2FnZScsIGhhbmRsZU1lc3NhZ2UpO1xuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICB3aW5kb3cucmVtb3ZlRXZlbnRMaXN0ZW5lcignbWVzc2FnZScsIGhhbmRsZU1lc3NhZ2UpO1xuICAgIH07XG4gIH0sIFtdKTtcbn07XG5leHBvcnQgZnVuY3Rpb24gTGF5b3V0KHsgY2hpbGRyZW4gfTogeyBjaGlsZHJlbjogUmVhY3ROb2RlIH0pIHtcbiAgdXNlSGFuZHNoYWtlUGFyZW50KCk7XG4gIHVzZUNvZGVHZW4oKTtcbiAgdXNlUmVmcmVzaCgpO1xuICB1c2VIYW5kbGVTY3JlZW5zaG90UmVxdWVzdCgpO1xuICB1c2VEZXZTZXJ2ZXJIZWFydGJlYXQoKTtcbiAgY29uc3QgbmF2aWdhdGUgPSB1c2VOYXZpZ2F0ZSgpO1xuICBjb25zdCBsb2NhdGlvbiA9IHVzZUxvY2F0aW9uKCk7XG4gIGNvbnN0IHBhdGhuYW1lID0gbG9jYXRpb24/LnBhdGhuYW1lO1xuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IGhhbmRsZU1lc3NhZ2UgPSAoZXZlbnQ6IE1lc3NhZ2VFdmVudCkgPT4ge1xuICAgICAgaWYgKGV2ZW50LmRhdGEudHlwZSA9PT0gJ3NhbmRib3g6bmF2aWdhdGlvbicpIHtcbiAgICAgICAgbmF2aWdhdGUoZXZlbnQuZGF0YS5wYXRobmFtZSk7XG4gICAgICB9XG4gICAgfTtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcignbWVzc2FnZScsIGhhbmRsZU1lc3NhZ2UpO1xuICAgIHdpbmRvdy5wYXJlbnQucG9zdE1lc3NhZ2UoeyB0eXBlOiAnc2FuZGJveDp3ZWI6cmVhZHknIH0sICcqJyk7XG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdtZXNzYWdlJywgaGFuZGxlTWVzc2FnZSk7XG4gICAgfTtcbiAgfSwgW25hdmlnYXRlXSk7XG5cbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBpZiAocGF0aG5hbWUpIHtcbiAgICAgIHdpbmRvdy5wYXJlbnQucG9zdE1lc3NhZ2UoXG4gICAgICAgIHtcbiAgICAgICAgICB0eXBlOiAnc2FuZGJveDp3ZWI6bmF2aWdhdGlvbicsXG4gICAgICAgICAgcGF0aG5hbWUsXG4gICAgICAgIH0sXG4gICAgICAgICcqJ1xuICAgICAgKTtcbiAgICB9XG4gIH0sIFtwYXRobmFtZV0pO1xuICByZXR1cm4gKFxuICAgIDxodG1sIGxhbmc9XCJlblwiPlxuICAgICAgPGhlYWQ+XG4gICAgICAgIDxtZXRhIGNoYXJTZXQ9XCJ1dGYtOFwiIC8+XG4gICAgICAgIDxtZXRhIG5hbWU9XCJ2aWV3cG9ydFwiIGNvbnRlbnQ9XCJ3aWR0aD1kZXZpY2Utd2lkdGgsIGluaXRpYWwtc2NhbGU9MVwiIC8+XG4gICAgICAgIDxNZXRhIC8+XG4gICAgICAgIDxMaW5rcyAvPlxuICAgICAgICA8c2NyaXB0IHR5cGU9XCJtb2R1bGVcIiBzcmM9XCIvc3JjL19fY3JlYXRlL2Rldi1lcnJvci1vdmVybGF5LmpzXCI+PC9zY3JpcHQ+XG4gICAgICAgIDxsaW5rIHJlbD1cImljb25cIiBocmVmPVwiL3NyYy9fX2NyZWF0ZS9mYXZpY29uLnBuZ1wiIC8+XG4gICAgICAgIHtMb2FkRm9udHNTU1IgPyA8TG9hZEZvbnRzU1NSIC8+IDogbnVsbH1cbiAgICAgIDwvaGVhZD5cbiAgICAgIDxib2R5PlxuICAgICAgICA8Q2xpZW50T25seSBsb2FkZXI9eygpID0+IGNoaWxkcmVufSAvPlxuICAgICAgICA8SG90UmVsb2FkSW5kaWNhdG9yIC8+XG4gICAgICAgIDxUb2FzdGVyIHBvc2l0aW9uPVwiYm90dG9tLXJpZ2h0XCIgLz5cbiAgICAgICAgPFNjcm9sbFJlc3RvcmF0aW9uIC8+XG4gICAgICAgIDxTY3JpcHRzIC8+XG4gICAgICAgIDxzY3JpcHQgc3JjPVwiaHR0cHM6Ly9raXQuZm9udGF3ZXNvbWUuY29tLzJjMTVjYzBjYzcuanNcIiBjcm9zc09yaWdpbj1cImFub255bW91c1wiIGFzeW5jIC8+XG4gICAgICA8L2JvZHk+XG4gICAgPC9odG1sPlxuICApO1xufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBBcHAoKSB7XG4gIHJldHVybiAoXG4gICAgPFNlc3Npb25Qcm92aWRlcj5cbiAgICAgIDxPdXRsZXQgLz5cbiAgICA8L1Nlc3Npb25Qcm92aWRlcj5cbiAgKTtcbn1cbiJdLCJmaWxlIjoiL2hvbWUvdXNlci9hcHBzL3dlYi9zcmMvYXBwL3Jvb3QudHN4In0=