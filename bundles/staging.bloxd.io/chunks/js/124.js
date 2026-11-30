export const id = 124;
export const ids = [124];
export const modules = {
  6135: (ss, Qs, fs) => {
    function Ts(ss) {
      return Ts = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Ts(ss)
    }
    Object.defineProperty(Qs, "__esModule", {
      value: !0
    }), Qs.default = void 0;
    var ws = Hs(fs(1165)),
      Ds = function(ss, Qs) {
        if (!Qs && ss && ss.__esModule) return ss;
        if (null === ss || "object" !== Ts(ss) && "function" !== typeof ss) return {
          default: ss
        };
        var fs = Us(Qs);
        if (fs && fs.has(ss)) return fs.get(ss);
        var ws = {},
          Ds = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var Ks in ss)
          if ("default" !== Ks && Object.prototype.hasOwnProperty.call(ss, Ks)) {
            var ls = Ds ? Object.getOwnPropertyDescriptor(ss, Ks) : null;
            ls && (ls.get || ls.set) ? Object.defineProperty(ws, Ks, ls) : ws[Ks] = ss[Ks]
          } ws.default = ss, fs && fs.set(ss, ws);
        return ws
      }(fs(53)),
      Ks = Hs(fs(6102)),
      ls = Hs(fs(6140)),
      Fs = fs(6142),
      vs = fs(1357);

    function Us(ss) {
      if ("function" !== typeof WeakMap) return null;
      var Qs = new WeakMap,
        fs = new WeakMap;
      return (Us = function(ss) {
        return ss ? fs : Qs
      })(ss)
    }

    function Hs(ss) {
      return ss && ss.__esModule ? ss : {
        default: ss
      }
    }

    function as(ss, Qs) {
      var fs = "undefined" !== typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
      if (!fs) {
        if (Array.isArray(ss) || (fs = function(ss, Qs) {
            if (!ss) return;
            if ("string" === typeof ss) return Bs(ss, Qs);
            var fs = Object.prototype.toString.call(ss).slice(8, -1);
            "Object" === fs && ss.constructor && (fs = ss.constructor.name);
            if ("Map" === fs || "Set" === fs) return Array.from(ss);
            if ("Arguments" === fs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(fs)) return Bs(ss, Qs)
          }(ss)) || Qs && ss && "number" === typeof ss.length) {
          fs && (ss = fs);
          var Ts = 0,
            ws = function() {};
          return {
            s: ws,
            n: function() {
              return Ts >= ss.length ? {
                done: !0
              } : {
                done: !1,
                value: ss[Ts++]
              }
            },
            e: function(ss) {
              throw ss
            },
            f: ws
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Ds, Ks = !0,
        ls = !1;
      return {
        s: function() {
          fs = fs.call(ss)
        },
        n: function() {
          var ss = fs.next();
          return Ks = ss.done, ss
        },
        e: function(ss) {
          ls = !0, Ds = ss
        },
        f: function() {
          try {
            Ks || null == fs.return || fs.return()
          } finally {
            if (ls) throw Ds
          }
        }
      }
    }

    function Bs(ss, Qs) {
      (null == Qs || Qs > ss.length) && (Qs = ss.length);
      for (var fs = 0, Ts = new Array(Qs); fs < Qs; fs++) Ts[fs] = ss[fs];
      return Ts
    }

    function Os(ss, Qs) {
      for (var fs = 0; fs < Qs.length; fs++) {
        var Ts = Qs[fs];
        Ts.enumerable = Ts.enumerable || !1, Ts.configurable = !0, "value" in Ts && (Ts.writable = !0), Object.defineProperty(ss, Ts.key, Ts)
      }
    }

    function As(ss, Qs) {
      return As = Object.setPrototypeOf || function(ss, Qs) {
        return ss.__proto__ = Qs, ss
      }, As(ss, Qs)
    }

    function Ms(ss) {
      var Qs = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (ss) {
          return !1
        }
      }();
      return function() {
        var fs, ws = es(ss);
        if (Qs) {
          var Ds = es(this).constructor;
          fs = Reflect.construct(ws, arguments, Ds)
        } else fs = ws.apply(this, arguments);
        return function(ss, Qs) {
          if (Qs && ("object" === Ts(Qs) || "function" === typeof Qs)) return Qs;
          if (void 0 !== Qs) throw new TypeError("Derived constructors may only return object or undefined");
          return ys(ss)
        }(this, fs)
      }
    }

    function ys(ss) {
      if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return ss
    }

    function es(ss) {
      return es = Object.setPrototypeOf ? Object.getPrototypeOf : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, es(ss)
    }

    function ns(ss, Qs, fs) {
      return Qs in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }
    var Ns = {
        orientation: {
          horizontal: {
            dimension: "width",
            direction: "left",
            reverseDirection: "right",
            coordinate: "x"
          },
          vertical: {
            dimension: "height",
            direction: "top",
            reverseDirection: "bottom",
            coordinate: "y"
          }
        }
      },
      cs = function(ss) {
        ! function(ss, Qs) {
          if ("function" !== typeof Qs && null !== Qs) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(ss, "prototype", {
            value: Object.create(Qs && Qs.prototype, {
              constructor: {
                value: ss,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), Qs && As(ss, Qs)
        }(Ks, ss);
        var Qs, fs, Ts, Ds = Ms(Ks);

        function Ks(ss, Qs) {
          var fs;
          return function(ss, Qs) {
            if (!(ss instanceof Qs)) throw new TypeError("Cannot call a class as a function")
          }(this, Ks), ns(ys(fs = Ds.call(this, ss, Qs)), "handleFormat", (function(ss) {
            var Qs = fs.props.format;
            return Qs ? Qs(ss) : ss
          })), ns(ys(fs), "handleUpdate", (function() {
            if (fs.slider) {
              var ss = fs.props.orientation,
                Qs = (0, Fs.capitalize)(Ns.orientation[ss].dimension),
                Ts = fs.slider["offset".concat(Qs)],
                ws = fs.handle["offset".concat(Qs)];
              fs.setState({
                limit: Ts - ws,
                grab: ws / 2
              })
            }
          })), ns(ys(fs), "handleStart", (function(ss) {
            var Qs = fs.props.onChangeStart;
            document.addEventListener("mousemove", fs.handleDrag), document.addEventListener("mouseup", fs.handleEnd), fs.setState({
              active: !0
            }, (function() {
              Qs && Qs(ss)
            }))
          })), ns(ys(fs), "handleDrag", (function(ss) {
            ss.stopPropagation();
            var Qs = fs.props.onChange,
              Ts = ss.target,
              ws = Ts.className,
              Ds = Ts.classList,
              Ks = Ts.dataset;
            if (Qs && "rangeslider__labels" !== ws) {
              var ls = fs.position(ss);
              Ds && Ds.contains("rangeslider__label-item") && Ks.value && (ls = parseFloat(Ks.value)), Qs && Qs(ls, ss)
            }
          })), ns(ys(fs), "handleEnd", (function(ss) {
            var Qs = fs.props.onChangeComplete;
            fs.setState({
              active: !1
            }, (function() {
              Qs && Qs(ss)
            })), document.removeEventListener("mousemove", fs.handleDrag), document.removeEventListener("mouseup", fs.handleEnd)
          })), ns(ys(fs), "handleKeyDown", (function(ss) {
            ss.preventDefault();
            var Qs, Ts = ss.keyCode,
              ws = fs.props,
              Ds = ws.value,
              Ks = ws.min,
              ls = ws.max,
              Fs = ws.step,
              vs = ws.onChange;
            switch (Ts) {
              case 38:
              case 39:
                Qs = Ds + Fs > ls ? ls : Ds + Fs, vs && vs(Qs, ss);
                break;
              case 37:
              case 40:
                Qs = Ds - Fs < Ks ? Ks : Ds - Fs, vs && vs(Qs, ss)
            }
          })), ns(ys(fs), "getPositionFromValue", (function(ss) {
            var Qs = fs.state.limit,
              Ts = fs.props,
              ws = Ts.min,
              Ds = (ss - ws) / (Ts.max - ws);
            return Math.round(Ds * Qs)
          })), ns(ys(fs), "getValueFromPosition", (function(ss) {
            var Qs = fs.state.limit,
              Ts = fs.props,
              ws = Ts.orientation,
              Ds = Ts.min,
              Ks = Ts.max,
              ls = Ts.step,
              vs = (0, Fs.clamp)(ss, 0, Qs) / (Qs || 1),
              Us = ls * Math.round(vs * (Ks - Ds) / ls),
              Hs = "horizontal" === ws ? Us + Ds : Ks - Us;
            return (0, Fs.clamp)(Hs, Ds, Ks)
          })), ns(ys(fs), "position", (function(ss) {
            var Qs = fs.state.grab,
              Ts = fs.props,
              ws = Ts.orientation,
              Ds = Ts.reverse,
              Ks = fs.slider,
              ls = Ns.orientation[ws].coordinate,
              vs = Ds ? Ns.orientation[ws].reverseDirection : Ns.orientation[ws].direction,
              Us = "client".concat((0, Fs.capitalize)(ls)),
              Hs = ss.touches ? ss.touches[0][Us] : ss[Us],
              as = Ks.getBoundingClientRect()[vs],
              Bs = Ds ? as - Hs - Qs : Hs - as - Qs;
            return fs.getValueFromPosition(Bs)
          })), ns(ys(fs), "coordinates", (function(ss) {
            var Qs = fs.state,
              Ts = Qs.limit,
              ws = Qs.grab,
              Ds = fs.props.orientation,
              Ks = fs.getValueFromPosition(ss),
              ls = fs.getPositionFromValue(Ks),
              Fs = "horizontal" === Ds ? ls + ws : ls;
            return {
              fill: "horizontal" === Ds ? Fs : Ts - Fs,
              handle: Fs,
              label: Fs
            }
          })), ns(ys(fs), "renderLabels", (function(ss) {
            return (0, vs.jsx)("ul", {
              ref: function(ss) {
                fs.labels = ss
              },
              className: (0, ws.default)("rangeslider__labels"),
              children: ss
            })
          })), fs.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, fs
        }
        return Qs = Ks, (fs = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new ls.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var ss = this,
              Qs = this.props,
              fs = Qs.value,
              Ts = Qs.orientation,
              Ds = Qs.className,
              Ks = Qs.tooltip,
              ls = Qs.reverse,
              Fs = Qs.labels,
              Us = Qs.min,
              Hs = Qs.max,
              Bs = Qs.handleLabel,
              Os = this.state.active,
              As = Ns.orientation[Ts].dimension,
              Ms = ls ? Ns.orientation[Ts].reverseDirection : Ns.orientation[Ts].direction,
              ys = this.getPositionFromValue(fs),
              es = this.coordinates(ys),
              cs = ns({}, As, "".concat(es.fill, "px")),
              Gs = ns({}, Ms, "".concat(es.handle, "px")),
              Cs = Ks && Os,
              ks = [],
              hs = Object.keys(Fs);
            if (hs.length > 0) {
              var Zs, Ls = as(hs = hs.sort((function(ss, Qs) {
                return ls ? ss - Qs : Qs - ss
              })));
              try {
                for (Ls.s(); !(Zs = Ls.n()).done;) {
                  var ds = Zs.value,
                    ts = this.getPositionFromValue(ds),
                    rs = this.coordinates(ts),
                    us = ns({}, Ms, "".concat(rs.label, "px"));
                  ks.push((0, vs.jsx)("li", {
                    className: (0, ws.default)("rangeslider__label-item"),
                    "data-value": ds,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: us,
                    children: this.props.labels[ds]
                  }, ds))
                }
              } catch (Is) {
                Ls.e(Is)
              } finally {
                Ls.f()
              }
            }
            return (0, vs.jsxs)("div", {
              ref: function(Qs) {
                ss.slider = Qs
              },
              className: (0, ws.default)("rangeslider", "rangeslider-".concat(Ts), {
                "rangeslider-reverse": ls
              }, Ds),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": Us,
              "aria-valuemax": Hs,
              "aria-valuenow": fs,
              "aria-orientation": Ts,
              children: [(0, vs.jsx)("div", {
                className: "rangeslider__fill",
                style: cs
              }), (0, vs.jsxs)("div", {
                ref: function(Qs) {
                  ss.handle = Qs
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: Gs,
                tabIndex: 0,
                children: [Cs && (0, vs.jsx)("div", {
                  ref: function(Qs) {
                    ss.tooltip = Qs
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, vs.jsx)("span", {
                    children: this.handleFormat(fs)
                  })
                }), (0, vs.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: Bs
                })]
              }), Fs && this.renderLabels(ks)]
            })
          }
        }]) && Os(Qs.prototype, fs), Ts && Os(Qs, Ts), Object.defineProperty(Qs, "prototype", {
          writable: !1
        }), Ks
      }(Ds.Component);
    ns(cs, "propTypes", {
      min: Ks.default.number,
      max: Ks.default.number,
      step: Ks.default.number,
      value: Ks.default.number,
      orientation: Ks.default.string,
      tooltip: Ks.default.bool,
      reverse: Ks.default.bool,
      labels: Ks.default.object,
      handleLabel: Ks.default.string,
      format: Ks.default.func,
      onChangeStart: Ks.default.func,
      onChange: Ks.default.func,
      onChangeComplete: Ks.default.func
    }), ns(cs, "defaultProps", {
      min: 0,
      max: 100,
      step: 1,
      value: 0,
      orientation: "horizontal",
      tooltip: !0,
      reverse: !1,
      labels: {},
      handleLabel: ""
    });
    var Gs = cs;
    Qs.default = Gs
  },
  6127: (ss, Qs, fs) => {
    var Ts;
    Qs.d = void 0;
    var ws = ((Ts = fs(6135)) && Ts.__esModule ? Ts : {
      default: Ts
    }).default;
    Qs.d = ws
  },
  6142: (ss, Qs) => {
    Object.defineProperty(Qs, "__esModule", {
      value: !0
    }), Qs.capitalize = function(ss) {
      return ss.charAt(0).toUpperCase() + ss.substr(1)
    }, Qs.clamp = function(ss, Qs, fs) {
      return Math.min(Math.max(ss, Qs), fs)
    }
  },
  6104: (ss, Qs, fs) => {
    var Ts = fs(6111);

    function ws() {}

    function Ds() {}
    Ds.resetWarningCache = ws, ss.exports = function() {
      function ss(ss, Qs, fs, ws, Ds, Ks) {
        if (Ks !== Ts) {
          var ls = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw ls.name = "Invariant Violation", ls
        }
      }

      function Qs() {
        return ss
      }
      ss.isRequired = ss;
      var fs = {
        array: ss,
        bigint: ss,
        bool: ss,
        func: ss,
        number: ss,
        object: ss,
        string: ss,
        symbol: ss,
        any: ss,
        arrayOf: Qs,
        element: ss,
        elementType: ss,
        instanceOf: Qs,
        node: ss,
        objectOf: Qs,
        oneOf: Qs,
        oneOfType: Qs,
        shape: Qs,
        exact: Qs,
        checkPropTypes: Ds,
        resetWarningCache: ws
      };
      return fs.PropTypes = fs, fs
    }
  },
  6102: (ss, Qs, fs) => {
    ss.exports = fs(6104)()
  },
  6111: ss => {
    ss.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  6140: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => ks
    });
    var Ts = function() {
        if ("undefined" !== typeof Map) return Map;

        function ss(ss, Qs) {
          var fs = -1;
          return ss.some((function(ss, Ts) {
            return ss[0] === Qs && (fs = Ts, !0)
          })), fs
        }
        return function() {
          function Qs() {
            this.__entries__ = []
          }
          return Object.defineProperty(Qs.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), Qs.prototype.get = function(Qs) {
            var fs = ss(this.__entries__, Qs),
              Ts = this.__entries__[fs];
            return Ts && Ts[1]
          }, Qs.prototype.set = function(Qs, fs) {
            var Ts = ss(this.__entries__, Qs);
            ~Ts ? this.__entries__[Ts][1] = fs : this.__entries__.push([Qs, fs])
          }, Qs.prototype.delete = function(Qs) {
            var fs = this.__entries__,
              Ts = ss(fs, Qs);
            ~Ts && fs.splice(Ts, 1)
          }, Qs.prototype.has = function(Qs) {
            return !!~ss(this.__entries__, Qs)
          }, Qs.prototype.clear = function() {
            this.__entries__.splice(0)
          }, Qs.prototype.forEach = function(ss, Qs) {
            void 0 === Qs && (Qs = null);
            for (var fs = 0, Ts = this.__entries__; fs < Ts.length; fs++) {
              var ws = Ts[fs];
              ss.call(Qs, ws[1], ws[0])
            }
          }, Qs
        }()
      }(),
      ws = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      Ds = "undefined" !== typeof fs.g && fs.g.Math === Math ? fs.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      Ks = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(Ds) : function(ss) {
        return setTimeout((function() {
          return ss(Date.now())
        }), 1e3 / 60)
      };
    var ls = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      Fs = "undefined" !== typeof MutationObserver,
      vs = function() {
        function ss() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(ss, Qs) {
            var fs = !1,
              Ts = !1,
              ws = 0;

            function Ds() {
              fs && (fs = !1, ss()), Ts && Fs()
            }

            function ls() {
              Ks(Ds)
            }

            function Fs() {
              var ss = Date.now();
              if (fs) {
                if (ss - ws < 2) return;
                Ts = !0
              } else fs = !0, Ts = !1, setTimeout(ls, Qs);
              ws = ss
            }
            return Fs
          }(this.refresh.bind(this), 20)
        }
        return ss.prototype.addObserver = function(ss) {
          ~this.observers_.indexOf(ss) || this.observers_.push(ss), this.connected_ || this.connect_()
        }, ss.prototype.removeObserver = function(ss) {
          var Qs = this.observers_,
            fs = Qs.indexOf(ss);
          ~fs && Qs.splice(fs, 1), !Qs.length && this.connected_ && this.disconnect_()
        }, ss.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, ss.prototype.updateObservers_ = function() {
          var ss = this.observers_.filter((function(ss) {
            return ss.gatherActive(), ss.hasActive()
          }));
          return ss.forEach((function(ss) {
            return ss.broadcastActive()
          })), ss.length > 0
        }, ss.prototype.connect_ = function() {
          ws && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), Fs ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, ss.prototype.disconnect_ = function() {
          ws && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, ss.prototype.onTransitionEnd_ = function(ss) {
          var Qs = ss.propertyName,
            fs = void 0 === Qs ? "" : Qs;
          ls.some((function(ss) {
            return !!~fs.indexOf(ss)
          })) && this.refresh()
        }, ss.getInstance = function() {
          return this.instance_ || (this.instance_ = new ss), this.instance_
        }, ss.instance_ = null, ss
      }(),
      Us = function(ss, Qs) {
        for (var fs = 0, Ts = Object.keys(Qs); fs < Ts.length; fs++) {
          var ws = Ts[fs];
          Object.defineProperty(ss, ws, {
            value: Qs[ws],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return ss
      },
      Hs = function(ss) {
        return ss && ss.ownerDocument && ss.ownerDocument.defaultView || Ds
      },
      as = es(0, 0, 0, 0);

    function Bs(ss) {
      return parseFloat(ss) || 0
    }

    function Os(ss) {
      for (var Qs = [], fs = 1; fs < arguments.length; fs++) Qs[fs - 1] = arguments[fs];
      return Qs.reduce((function(Qs, fs) {
        return Qs + Bs(ss["border-" + fs + "-width"])
      }), 0)
    }

    function As(ss) {
      var Qs = ss.clientWidth,
        fs = ss.clientHeight;
      if (!Qs && !fs) return as;
      var Ts = Hs(ss).getComputedStyle(ss),
        ws = function(ss) {
          for (var Qs = {}, fs = 0, Ts = ["top", "right", "bottom", "left"]; fs < Ts.length; fs++) {
            var ws = Ts[fs],
              Ds = ss["padding-" + ws];
            Qs[ws] = Bs(Ds)
          }
          return Qs
        }(Ts),
        Ds = ws.left + ws.right,
        Ks = ws.top + ws.bottom,
        ls = Bs(Ts.width),
        Fs = Bs(Ts.height);
      if ("border-box" === Ts.boxSizing && (Math.round(ls + Ds) !== Qs && (ls -= Os(Ts, "left", "right") + Ds), Math.round(Fs + Ks) !== fs && (Fs -= Os(Ts, "top", "bottom") + Ks)), ! function(ss) {
          return ss === Hs(ss).document.documentElement
        }(ss)) {
        var vs = Math.round(ls + Ds) - Qs,
          Us = Math.round(Fs + Ks) - fs;
        1 !== Math.abs(vs) && (ls -= vs), 1 !== Math.abs(Us) && (Fs -= Us)
      }
      return es(ws.left, ws.top, ls, Fs)
    }
    var Ms = "undefined" !== typeof SVGGraphicsElement ? function(ss) {
      return ss instanceof Hs(ss).SVGGraphicsElement
    } : function(ss) {
      return ss instanceof Hs(ss).SVGElement && "function" === typeof ss.getBBox
    };

    function ys(ss) {
      return ws ? Ms(ss) ? function(ss) {
        var Qs = ss.getBBox();
        return es(0, 0, Qs.width, Qs.height)
      }(ss) : As(ss) : as
    }

    function es(ss, Qs, fs, Ts) {
      return {
        x: ss,
        y: Qs,
        width: fs,
        height: Ts
      }
    }
    var ns = function() {
        function ss(ss) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = es(0, 0, 0, 0), this.target = ss
        }
        return ss.prototype.isActive = function() {
          var ss = ys(this.target);
          return this.contentRect_ = ss, ss.width !== this.broadcastWidth || ss.height !== this.broadcastHeight
        }, ss.prototype.broadcastRect = function() {
          var ss = this.contentRect_;
          return this.broadcastWidth = ss.width, this.broadcastHeight = ss.height, ss
        }, ss
      }(),
      Ns = function(ss, Qs) {
        var fs = function(ss) {
          var Qs = ss.x,
            fs = ss.y,
            Ts = ss.width,
            ws = ss.height,
            Ds = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            Ks = Object.create(Ds.prototype);
          return Us(Ks, {
            x: Qs,
            y: fs,
            width: Ts,
            height: ws,
            top: fs,
            right: Qs + Ts,
            bottom: ws + fs,
            left: Qs
          }), Ks
        }(Qs);
        Us(this, {
          target: ss,
          contentRect: fs
        })
      },
      cs = function() {
        function ss(ss, Qs, fs) {
          if (this.activeObservations_ = [], this.observations_ = new Ts, "function" !== typeof ss) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = ss, this.controller_ = Qs, this.callbackCtx_ = fs
        }
        return ss.prototype.observe = function(ss) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(ss instanceof Hs(ss).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var Qs = this.observations_;
            Qs.has(ss) || (Qs.set(ss, new ns(ss)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, ss.prototype.unobserve = function(ss) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(ss instanceof Hs(ss).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var Qs = this.observations_;
            Qs.has(ss) && (Qs.delete(ss), Qs.size || this.controller_.removeObserver(this))
          }
        }, ss.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, ss.prototype.gatherActive = function() {
          var ss = this;
          this.clearActive(), this.observations_.forEach((function(Qs) {
            Qs.isActive() && ss.activeObservations_.push(Qs)
          }))
        }, ss.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var ss = this.callbackCtx_,
              Qs = this.activeObservations_.map((function(ss) {
                return new Ns(ss.target, ss.broadcastRect())
              }));
            this.callback_.call(ss, Qs, ss), this.clearActive()
          }
        }, ss.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, ss.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, ss
      }(),
      Gs = "undefined" !== typeof WeakMap ? new WeakMap : new Ts,
      Cs = function ss(Qs) {
        if (!(this instanceof ss)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var fs = vs.getInstance(),
          Ts = new cs(Qs, fs, this);
        Gs.set(this, Ts)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(ss) {
      Cs.prototype[ss] = function() {
        var Qs;
        return (Qs = Gs.get(this))[ss].apply(Qs, arguments)
      }
    }));
    const ks = "undefined" !== typeof Ds.ResizeObserver ? Ds.ResizeObserver : Cs
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);