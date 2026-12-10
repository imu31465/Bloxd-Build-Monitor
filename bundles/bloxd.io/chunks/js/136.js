export const id = 136;
export const ids = [136];
export const modules = {
  7285: (ss, ws, Gs) => {
    function us(ss) {
      return us = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, us(ss)
    }
    Object.defineProperty(ws, "__esModule", {
      value: !0
    }), ws.default = void 0;
    var ns = Us(Gs(1294)),
      cs = function(ss, ws) {
        if (!ws && ss && ss.__esModule) return ss;
        if (null === ss || "object" !== us(ss) && "function" !== typeof ss) return {
          default: ss
        };
        var Gs = Zs(ws);
        if (Gs && Gs.has(ss)) return Gs.get(ss);
        var ns = {},
          cs = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var Es in ss)
          if ("default" !== Es && Object.prototype.hasOwnProperty.call(ss, Es)) {
            var Ks = cs ? Object.getOwnPropertyDescriptor(ss, Es) : null;
            Ks && (Ks.get || Ks.set) ? Object.defineProperty(ns, Es, Ks) : ns[Es] = ss[Es]
          } ns.default = ss, Gs && Gs.set(ss, ns);
        return ns
      }(Gs(67)),
      Es = Us(Gs(7244)),
      Ks = Us(Gs(7290)),
      bs = Gs(7296),
      os = Gs(1481);

    function Zs(ss) {
      if ("function" !== typeof WeakMap) return null;
      var ws = new WeakMap,
        Gs = new WeakMap;
      return (Zs = function(ss) {
        return ss ? Gs : ws
      })(ss)
    }

    function Us(ss) {
      return ss && ss.__esModule ? ss : {
        default: ss
      }
    }

    function Ps(ss, ws) {
      var Gs = "undefined" !== typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
      if (!Gs) {
        if (Array.isArray(ss) || (Gs = function(ss, ws) {
            if (!ss) return;
            if ("string" === typeof ss) return xs(ss, ws);
            var Gs = Object.prototype.toString.call(ss).slice(8, -1);
            "Object" === Gs && ss.constructor && (Gs = ss.constructor.name);
            if ("Map" === Gs || "Set" === Gs) return Array.from(ss);
            if ("Arguments" === Gs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gs)) return xs(ss, ws)
          }(ss)) || ws && ss && "number" === typeof ss.length) {
          Gs && (ss = Gs);
          var us = 0,
            ns = function() {};
          return {
            s: ns,
            n: function() {
              return us >= ss.length ? {
                done: !0
              } : {
                done: !1,
                value: ss[us++]
              }
            },
            e: function(ss) {
              throw ss
            },
            f: ns
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var cs, Es = !0,
        Ks = !1;
      return {
        s: function() {
          Gs = Gs.call(ss)
        },
        n: function() {
          var ss = Gs.next();
          return Es = ss.done, ss
        },
        e: function(ss) {
          Ks = !0, cs = ss
        },
        f: function() {
          try {
            Es || null == Gs.return || Gs.return()
          } finally {
            if (Ks) throw cs
          }
        }
      }
    }

    function xs(ss, ws) {
      (null == ws || ws > ss.length) && (ws = ss.length);
      for (var Gs = 0, us = new Array(ws); Gs < ws; Gs++) us[Gs] = ss[Gs];
      return us
    }

    function qs(ss, ws) {
      for (var Gs = 0; Gs < ws.length; Gs++) {
        var us = ws[Gs];
        us.enumerable = us.enumerable || !1, us.configurable = !0, "value" in us && (us.writable = !0), Object.defineProperty(ss, us.key, us)
      }
    }

    function ks(ss, ws) {
      return ks = Object.setPrototypeOf || function(ss, ws) {
        return ss.__proto__ = ws, ss
      }, ks(ss, ws)
    }

    function Qs(ss) {
      var ws = function() {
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
        var Gs, ns = ls(ss);
        if (ws) {
          var cs = ls(this).constructor;
          Gs = Reflect.construct(ns, arguments, cs)
        } else Gs = ns.apply(this, arguments);
        return function(ss, ws) {
          if (ws && ("object" === us(ws) || "function" === typeof ws)) return ws;
          if (void 0 !== ws) throw new TypeError("Derived constructors may only return object or undefined");
          return Ms(ss)
        }(this, Gs)
      }
    }

    function Ms(ss) {
      if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return ss
    }

    function ls(ss) {
      return ls = Object.setPrototypeOf ? Object.getPrototypeOf : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, ls(ss)
    }

    function Cs(ss, ws, Gs) {
      return ws in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }
    var ms = {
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
      gs = function(ss) {
        ! function(ss, ws) {
          if ("function" !== typeof ws && null !== ws) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(ss, "prototype", {
            value: Object.create(ws && ws.prototype, {
              constructor: {
                value: ss,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), ws && ks(ss, ws)
        }(Es, ss);
        var ws, Gs, us, cs = Qs(Es);

        function Es(ss, ws) {
          var Gs;
          return function(ss, ws) {
            if (!(ss instanceof ws)) throw new TypeError("Cannot call a class as a function")
          }(this, Es), Cs(Ms(Gs = cs.call(this, ss, ws)), "handleFormat", (function(ss) {
            var ws = Gs.props.format;
            return ws ? ws(ss) : ss
          })), Cs(Ms(Gs), "handleUpdate", (function() {
            if (Gs.slider) {
              var ss = Gs.props.orientation,
                ws = (0, bs.capitalize)(ms.orientation[ss].dimension),
                us = Gs.slider["offset".concat(ws)],
                ns = Gs.handle["offset".concat(ws)];
              Gs.setState({
                limit: us - ns,
                grab: ns / 2
              })
            }
          })), Cs(Ms(Gs), "handleStart", (function(ss) {
            var ws = Gs.props.onChangeStart;
            document.addEventListener("mousemove", Gs.handleDrag), document.addEventListener("mouseup", Gs.handleEnd), Gs.setState({
              active: !0
            }, (function() {
              ws && ws(ss)
            }))
          })), Cs(Ms(Gs), "handleDrag", (function(ss) {
            ss.stopPropagation();
            var ws = Gs.props.onChange,
              us = ss.target,
              ns = us.className,
              cs = us.classList,
              Es = us.dataset;
            if (ws && "rangeslider__labels" !== ns) {
              var Ks = Gs.position(ss);
              cs && cs.contains("rangeslider__label-item") && Es.value && (Ks = parseFloat(Es.value)), ws && ws(Ks, ss)
            }
          })), Cs(Ms(Gs), "handleEnd", (function(ss) {
            var ws = Gs.props.onChangeComplete;
            Gs.setState({
              active: !1
            }, (function() {
              ws && ws(ss)
            })), document.removeEventListener("mousemove", Gs.handleDrag), document.removeEventListener("mouseup", Gs.handleEnd)
          })), Cs(Ms(Gs), "handleKeyDown", (function(ss) {
            ss.preventDefault();
            var ws, us = ss.keyCode,
              ns = Gs.props,
              cs = ns.value,
              Es = ns.min,
              Ks = ns.max,
              bs = ns.step,
              os = ns.onChange;
            switch (us) {
              case 38:
              case 39:
                ws = cs + bs > Ks ? Ks : cs + bs, os && os(ws, ss);
                break;
              case 37:
              case 40:
                ws = cs - bs < Es ? Es : cs - bs, os && os(ws, ss)
            }
          })), Cs(Ms(Gs), "getPositionFromValue", (function(ss) {
            var ws = Gs.state.limit,
              us = Gs.props,
              ns = us.min,
              cs = (ss - ns) / (us.max - ns);
            return Math.round(cs * ws)
          })), Cs(Ms(Gs), "getValueFromPosition", (function(ss) {
            var ws = Gs.state.limit,
              us = Gs.props,
              ns = us.orientation,
              cs = us.min,
              Es = us.max,
              Ks = us.step,
              os = (0, bs.clamp)(ss, 0, ws) / (ws || 1),
              Zs = Ks * Math.round(os * (Es - cs) / Ks),
              Us = "horizontal" === ns ? Zs + cs : Es - Zs;
            return (0, bs.clamp)(Us, cs, Es)
          })), Cs(Ms(Gs), "position", (function(ss) {
            var ws = Gs.state.grab,
              us = Gs.props,
              ns = us.orientation,
              cs = us.reverse,
              Es = Gs.slider,
              Ks = ms.orientation[ns].coordinate,
              os = cs ? ms.orientation[ns].reverseDirection : ms.orientation[ns].direction,
              Zs = "client".concat((0, bs.capitalize)(Ks)),
              Us = ss.touches ? ss.touches[0][Zs] : ss[Zs],
              Ps = Es.getBoundingClientRect()[os],
              xs = cs ? Ps - Us - ws : Us - Ps - ws;
            return Gs.getValueFromPosition(xs)
          })), Cs(Ms(Gs), "coordinates", (function(ss) {
            var ws = Gs.state,
              us = ws.limit,
              ns = ws.grab,
              cs = Gs.props.orientation,
              Es = Gs.getValueFromPosition(ss),
              Ks = Gs.getPositionFromValue(Es),
              bs = "horizontal" === cs ? Ks + ns : Ks;
            return {
              fill: "horizontal" === cs ? bs : us - bs,
              handle: bs,
              label: bs
            }
          })), Cs(Ms(Gs), "renderLabels", (function(ss) {
            return (0, os.jsx)("ul", {
              ref: function(ss) {
                Gs.labels = ss
              },
              className: (0, ns.default)("rangeslider__labels"),
              children: ss
            })
          })), Gs.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, Gs
        }
        return ws = Es, (Gs = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new Ks.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var ss = this,
              ws = this.props,
              Gs = ws.value,
              us = ws.orientation,
              cs = ws.className,
              Es = ws.tooltip,
              Ks = ws.reverse,
              bs = ws.labels,
              Zs = ws.min,
              Us = ws.max,
              xs = ws.handleLabel,
              qs = this.state.active,
              ks = ms.orientation[us].dimension,
              Qs = Ks ? ms.orientation[us].reverseDirection : ms.orientation[us].direction,
              Ms = this.getPositionFromValue(Gs),
              ls = this.coordinates(Ms),
              gs = Cs({}, ks, "".concat(ls.fill, "px")),
              rs = Cs({}, Qs, "".concat(ls.handle, "px")),
              Ds = Es && qs,
              ys = [],
              Fs = Object.keys(bs);
            if (Fs.length > 0) {
              var zs, Os = Ps(Fs = Fs.sort((function(ss, ws) {
                return Ks ? ss - ws : ws - ss
              })));
              try {
                for (Os.s(); !(zs = Os.n()).done;) {
                  var Is = zs.value,
                    es = this.getPositionFromValue(Is),
                    Bs = this.coordinates(es),
                    Hs = Cs({}, Qs, "".concat(Bs.label, "px"));
                  ys.push((0, os.jsx)("li", {
                    className: (0, ns.default)("rangeslider__label-item"),
                    "data-value": Is,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: Hs,
                    children: this.props.labels[Is]
                  }, Is))
                }
              } catch (Ts) {
                Os.e(Ts)
              } finally {
                Os.f()
              }
            }
            return (0, os.jsxs)("div", {
              ref: function(ws) {
                ss.slider = ws
              },
              className: (0, ns.default)("rangeslider", "rangeslider-".concat(us), {
                "rangeslider-reverse": Ks
              }, cs),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": Zs,
              "aria-valuemax": Us,
              "aria-valuenow": Gs,
              "aria-orientation": us,
              children: [(0, os.jsx)("div", {
                className: "rangeslider__fill",
                style: gs
              }), (0, os.jsxs)("div", {
                ref: function(ws) {
                  ss.handle = ws
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: rs,
                tabIndex: 0,
                children: [Ds && (0, os.jsx)("div", {
                  ref: function(ws) {
                    ss.tooltip = ws
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, os.jsx)("span", {
                    children: this.handleFormat(Gs)
                  })
                }), (0, os.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: xs
                })]
              }), bs && this.renderLabels(ys)]
            })
          }
        }]) && qs(ws.prototype, Gs), us && qs(ws, us), Object.defineProperty(ws, "prototype", {
          writable: !1
        }), Es
      }(cs.Component);
    Cs(gs, "propTypes", {
      min: Es.default.number,
      max: Es.default.number,
      step: Es.default.number,
      value: Es.default.number,
      orientation: Es.default.string,
      tooltip: Es.default.bool,
      reverse: Es.default.bool,
      labels: Es.default.object,
      handleLabel: Es.default.string,
      format: Es.default.func,
      onChangeStart: Es.default.func,
      onChange: Es.default.func,
      onChangeComplete: Es.default.func
    }), Cs(gs, "defaultProps", {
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
    var rs = gs;
    ws.default = rs
  },
  7282: (ss, ws, Gs) => {
    var us;
    ws.d = void 0;
    var ns = ((us = Gs(7285)) && us.__esModule ? us : {
      default: us
    }).default;
    ws.d = ns
  },
  7296: (ss, ws) => {
    Object.defineProperty(ws, "__esModule", {
      value: !0
    }), ws.capitalize = function(ss) {
      return ss.charAt(0).toUpperCase() + ss.substr(1)
    }, ws.clamp = function(ss, ws, Gs) {
      return Math.min(Math.max(ss, ws), Gs)
    }
  },
  7247: (ss, ws, Gs) => {
    var us = Gs(7252);

    function ns() {}

    function cs() {}
    cs.resetWarningCache = ns, ss.exports = function() {
      function ss(ss, ws, Gs, ns, cs, Es) {
        if (Es !== us) {
          var Ks = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Ks.name = "Invariant Violation", Ks
        }
      }

      function ws() {
        return ss
      }
      ss.isRequired = ss;
      var Gs = {
        array: ss,
        bigint: ss,
        bool: ss,
        func: ss,
        number: ss,
        object: ss,
        string: ss,
        symbol: ss,
        any: ss,
        arrayOf: ws,
        element: ss,
        elementType: ss,
        instanceOf: ws,
        node: ss,
        objectOf: ws,
        oneOf: ws,
        oneOfType: ws,
        shape: ws,
        exact: ws,
        checkPropTypes: cs,
        resetWarningCache: ns
      };
      return Gs.PropTypes = Gs, Gs
    }
  },
  7244: (ss, ws, Gs) => {
    ss.exports = Gs(7247)()
  },
  7252: ss => {
    ss.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  7290: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => ys
    });
    var us = function() {
        if ("undefined" !== typeof Map) return Map;

        function ss(ss, ws) {
          var Gs = -1;
          return ss.some((function(ss, us) {
            return ss[0] === ws && (Gs = us, !0)
          })), Gs
        }
        return function() {
          function ws() {
            this.__entries__ = []
          }
          return Object.defineProperty(ws.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), ws.prototype.get = function(ws) {
            var Gs = ss(this.__entries__, ws),
              us = this.__entries__[Gs];
            return us && us[1]
          }, ws.prototype.set = function(ws, Gs) {
            var us = ss(this.__entries__, ws);
            ~us ? this.__entries__[us][1] = Gs : this.__entries__.push([ws, Gs])
          }, ws.prototype.delete = function(ws) {
            var Gs = this.__entries__,
              us = ss(Gs, ws);
            ~us && Gs.splice(us, 1)
          }, ws.prototype.has = function(ws) {
            return !!~ss(this.__entries__, ws)
          }, ws.prototype.clear = function() {
            this.__entries__.splice(0)
          }, ws.prototype.forEach = function(ss, ws) {
            void 0 === ws && (ws = null);
            for (var Gs = 0, us = this.__entries__; Gs < us.length; Gs++) {
              var ns = us[Gs];
              ss.call(ws, ns[1], ns[0])
            }
          }, ws
        }()
      }(),
      ns = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      cs = "undefined" !== typeof Gs.g && Gs.g.Math === Math ? Gs.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      Es = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(cs) : function(ss) {
        return setTimeout((function() {
          return ss(Date.now())
        }), 1e3 / 60)
      };
    var Ks = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      bs = "undefined" !== typeof MutationObserver,
      os = function() {
        function ss() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(ss, ws) {
            var Gs = !1,
              us = !1,
              ns = 0;

            function cs() {
              Gs && (Gs = !1, ss()), us && bs()
            }

            function Ks() {
              Es(cs)
            }

            function bs() {
              var ss = Date.now();
              if (Gs) {
                if (ss - ns < 2) return;
                us = !0
              } else Gs = !0, us = !1, setTimeout(Ks, ws);
              ns = ss
            }
            return bs
          }(this.refresh.bind(this), 20)
        }
        return ss.prototype.addObserver = function(ss) {
          ~this.observers_.indexOf(ss) || this.observers_.push(ss), this.connected_ || this.connect_()
        }, ss.prototype.removeObserver = function(ss) {
          var ws = this.observers_,
            Gs = ws.indexOf(ss);
          ~Gs && ws.splice(Gs, 1), !ws.length && this.connected_ && this.disconnect_()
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
          ns && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), bs ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, ss.prototype.disconnect_ = function() {
          ns && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, ss.prototype.onTransitionEnd_ = function(ss) {
          var ws = ss.propertyName,
            Gs = void 0 === ws ? "" : ws;
          Ks.some((function(ss) {
            return !!~Gs.indexOf(ss)
          })) && this.refresh()
        }, ss.getInstance = function() {
          return this.instance_ || (this.instance_ = new ss), this.instance_
        }, ss.instance_ = null, ss
      }(),
      Zs = function(ss, ws) {
        for (var Gs = 0, us = Object.keys(ws); Gs < us.length; Gs++) {
          var ns = us[Gs];
          Object.defineProperty(ss, ns, {
            value: ws[ns],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return ss
      },
      Us = function(ss) {
        return ss && ss.ownerDocument && ss.ownerDocument.defaultView || cs
      },
      Ps = ls(0, 0, 0, 0);

    function xs(ss) {
      return parseFloat(ss) || 0
    }

    function qs(ss) {
      for (var ws = [], Gs = 1; Gs < arguments.length; Gs++) ws[Gs - 1] = arguments[Gs];
      return ws.reduce((function(ws, Gs) {
        return ws + xs(ss["border-" + Gs + "-width"])
      }), 0)
    }

    function ks(ss) {
      var ws = ss.clientWidth,
        Gs = ss.clientHeight;
      if (!ws && !Gs) return Ps;
      var us = Us(ss).getComputedStyle(ss),
        ns = function(ss) {
          for (var ws = {}, Gs = 0, us = ["top", "right", "bottom", "left"]; Gs < us.length; Gs++) {
            var ns = us[Gs],
              cs = ss["padding-" + ns];
            ws[ns] = xs(cs)
          }
          return ws
        }(us),
        cs = ns.left + ns.right,
        Es = ns.top + ns.bottom,
        Ks = xs(us.width),
        bs = xs(us.height);
      if ("border-box" === us.boxSizing && (Math.round(Ks + cs) !== ws && (Ks -= qs(us, "left", "right") + cs), Math.round(bs + Es) !== Gs && (bs -= qs(us, "top", "bottom") + Es)), ! function(ss) {
          return ss === Us(ss).document.documentElement
        }(ss)) {
        var os = Math.round(Ks + cs) - ws,
          Zs = Math.round(bs + Es) - Gs;
        1 !== Math.abs(os) && (Ks -= os), 1 !== Math.abs(Zs) && (bs -= Zs)
      }
      return ls(ns.left, ns.top, Ks, bs)
    }
    var Qs = "undefined" !== typeof SVGGraphicsElement ? function(ss) {
      return ss instanceof Us(ss).SVGGraphicsElement
    } : function(ss) {
      return ss instanceof Us(ss).SVGElement && "function" === typeof ss.getBBox
    };

    function Ms(ss) {
      return ns ? Qs(ss) ? function(ss) {
        var ws = ss.getBBox();
        return ls(0, 0, ws.width, ws.height)
      }(ss) : ks(ss) : Ps
    }

    function ls(ss, ws, Gs, us) {
      return {
        x: ss,
        y: ws,
        width: Gs,
        height: us
      }
    }
    var Cs = function() {
        function ss(ss) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = ls(0, 0, 0, 0), this.target = ss
        }
        return ss.prototype.isActive = function() {
          var ss = Ms(this.target);
          return this.contentRect_ = ss, ss.width !== this.broadcastWidth || ss.height !== this.broadcastHeight
        }, ss.prototype.broadcastRect = function() {
          var ss = this.contentRect_;
          return this.broadcastWidth = ss.width, this.broadcastHeight = ss.height, ss
        }, ss
      }(),
      ms = function(ss, ws) {
        var Gs = function(ss) {
          var ws = ss.x,
            Gs = ss.y,
            us = ss.width,
            ns = ss.height,
            cs = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            Es = Object.create(cs.prototype);
          return Zs(Es, {
            x: ws,
            y: Gs,
            width: us,
            height: ns,
            top: Gs,
            right: ws + us,
            bottom: ns + Gs,
            left: ws
          }), Es
        }(ws);
        Zs(this, {
          target: ss,
          contentRect: Gs
        })
      },
      gs = function() {
        function ss(ss, ws, Gs) {
          if (this.activeObservations_ = [], this.observations_ = new us, "function" !== typeof ss) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = ss, this.controller_ = ws, this.callbackCtx_ = Gs
        }
        return ss.prototype.observe = function(ss) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(ss instanceof Us(ss).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var ws = this.observations_;
            ws.has(ss) || (ws.set(ss, new Cs(ss)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, ss.prototype.unobserve = function(ss) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(ss instanceof Us(ss).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var ws = this.observations_;
            ws.has(ss) && (ws.delete(ss), ws.size || this.controller_.removeObserver(this))
          }
        }, ss.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, ss.prototype.gatherActive = function() {
          var ss = this;
          this.clearActive(), this.observations_.forEach((function(ws) {
            ws.isActive() && ss.activeObservations_.push(ws)
          }))
        }, ss.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var ss = this.callbackCtx_,
              ws = this.activeObservations_.map((function(ss) {
                return new ms(ss.target, ss.broadcastRect())
              }));
            this.callback_.call(ss, ws, ss), this.clearActive()
          }
        }, ss.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, ss.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, ss
      }(),
      rs = "undefined" !== typeof WeakMap ? new WeakMap : new us,
      Ds = function ss(ws) {
        if (!(this instanceof ss)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var Gs = os.getInstance(),
          us = new gs(ws, Gs, this);
        rs.set(this, us)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(ss) {
      Ds.prototype[ss] = function() {
        var ws;
        return (ws = rs.get(this))[ss].apply(ws, arguments)
      }
    }));
    const ys = "undefined" !== typeof cs.ResizeObserver ? cs.ResizeObserver : Ds
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);