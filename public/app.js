"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
require("./App.css");
var _logo = _interopRequireDefault(require("./logo.svg"));
var _NativeProgressBar = require("./components/NativeProgressBar");
var _MUIButtonComp = _interopRequireDefault(require("./components/MUIButtonComp"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
const LazyComp = /*#__PURE__*/(0, _react.lazy)(() => Promise.resolve().then(() => _interopRequireWildcard(require("./components/LazyComp"))));
function App() {
  const greet = "i am app comp";
  let data = async function data() {
    return "hello";
  };
  console.log(data());
  return /*#__PURE__*/_react.default.createElement("div", {
    className: "head"
  }, greet, /*#__PURE__*/_react.default.createElement("img", {
    src: _logo.default,
    alt: "logo",
    width: "200px"
  }), /*#__PURE__*/_react.default.createElement(_NativeProgressBar.NativeProgressBar, null), /*#__PURE__*/_react.default.createElement(_MUIButtonComp.default, null), /*#__PURE__*/_react.default.createElement(LazyComp, null));
}
var _default = exports.default = App;
