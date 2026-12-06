export const id = 131;
export const ids = [131];
export const modules = {
  6890: (ss, Cs, ts) => {
    function ks(ss) {
      return ks = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, ks(ss)
    }
    Object.defineProperty(Cs, "__esModule", {
      value: !0
    }), Cs.default = void 0;
    var os = xs(ts(1325)),
      Es = function(ss, Cs) {
        if (!Cs && ss && ss.__esModule) return ss;
        if (null === ss || "object" !== ks(ss) && "function" !== typeof ss) return {
          default: ss
        };
        var ts = ps(Cs);
        if (ts && ts.has(ss)) return ts.get(ss);
        var os = {},
          Es = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var Ps in ss)
          if ("default" !== Ps && Object.prototype.hasOwnProperty.call(ss, Ps)) {
            var Os = Es ? Object.getOwnPropertyDescriptor(ss, Ps) : null;
            Os && (Os.get || Os.set) ? Object.defineProperty(os, Ps, Os) : os[Ps] = ss[Ps]
          } os.default = ss, ts && ts.set(ss, os);
        return os
      }(ts(49)),
      Ps = xs(ts(6835)),
      Os = xs(ts(6894)),
      zs = ts(6901),
      hs = ts(1516);

    function ps(ss) {
      if ("function" !== typeof WeakMap) return null;
      var Cs = new WeakMap,
        ts = new WeakMap;
      return (ps = function(ss) {
        return ss ? ts : Cs
      })(ss)
    }

    function xs(ss) {
      return ss && ss.__esModule ? ss : {
        default: ss
      }
    }

    function Ds(ss, Cs) {
      var ts = "undefined" !== typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
      if (!ts) {
        if (Array.isArray(ss) || (ts = function(ss, Cs) {
            if (!ss) return;
            if ("string" === typeof ss) return qs(ss, Cs);
            var ts = Object.prototype.toString.call(ss).slice(8, -1);
            "Object" === ts && ss.constructor && (ts = ss.constructor.name);
            if ("Map" === ts || "Set" === ts) return Array.from(ss);
            if ("Arguments" === ts || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(ts)) return qs(ss, Cs)
          }(ss)) || Cs && ss && "number" === typeof ss.length) {
          ts && (ss = ts);
          var ks = 0,
            os = function() {};
          return {
            s: os,
            n: function() {
              return ks >= ss.length ? {
                done: !0
              } : {
                done: !1,
                value: ss[ks++]
              }
            },
            e: function(ss) {
              throw ss
            },
            f: os
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Es, Ps = !0,
        Os = !1;
      return {
        s: function() {
          ts = ts.call(ss)
        },
        n: function() {
          var ss = ts.next();
          return Ps = ss.done, ss
        },
        e: function(ss) {
          Os = !0, Es = ss
        },
        f: function() {
          try {
            Ps || null == ts.return || ts.return()
          } finally {
            if (Os) throw Es
          }
        }
      }
    }

    function qs(ss, Cs) {
      (null == Cs || Cs > ss.length) && (Cs = ss.length);
      for (var ts = 0, ks = new Array(Cs); ts < Cs; ts++) ks[ts] = ss[ts];
      return ks
    }

    function fs(ss, Cs) {
      for (var ts = 0; ts < Cs.length; ts++) {
        var ks = Cs[ts];
        ks.enumerable = ks.enumerable || !1, ks.configurable = !0, "value" in ks && (ks.writable = !0), Object.defineProperty(ss, ks.key, ks)
      }
    }

    function Hs(ss, Cs) {
      return Hs = Object.setPrototypeOf || function(ss, Cs) {
        return ss.__proto__ = Cs, ss
      }, Hs(ss, Cs)
    }

    function Ts(ss) {
      var Cs = function() {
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
        var ts, os = ws(ss);
        if (Cs) {
          var Es = ws(this).constructor;
          ts = Reflect.construct(os, arguments, Es)
        } else ts = os.apply(this, arguments);
        return function(ss, Cs) {
          if (Cs && ("object" === ks(Cs) || "function" === typeof Cs)) return Cs;
          if (void 0 !== Cs) throw new TypeError("Derived constructors may only return object or undefined");
          return Ms(ss)
        }(this, ts)
      }
    }

    function Ms(ss) {
      if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return ss
    }

    function ws(ss) {
      return ws = Object.setPrototypeOf ? Object.getPrototypeOf : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, ws(ss)
    }

    function Xs(ss, Cs, ts) {
      return Cs in ss ? Object.defineProperty(ss, Cs, {
        value: ts,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Cs] = ts, ss
    }
    var As = {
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
      Ss = function(ss) {
        ! function(ss, Cs) {
          if ("function" !== typeof Cs && null !== Cs) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(ss, "prototype", {
            value: Object.create(Cs && Cs.prototype, {
              constructor: {
                value: ss,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), Cs && Hs(ss, Cs)
        }(Ps, ss);
        var Cs, ts, ks, Es = Ts(Ps);

        function Ps(ss, Cs) {
          var ts;
          return function(ss, Cs) {
            if (!(ss instanceof Cs)) throw new TypeError("Cannot call a class as a function")
          }(this, Ps), Xs(Ms(ts = Es.call(this, ss, Cs)), "handleFormat", (function(ss) {
            var Cs = ts.props.format;
            return Cs ? Cs(ss) : ss
          })), Xs(Ms(ts), "handleUpdate", (function() {
            if (ts.slider) {
              var ss = ts.props.orientation,
                Cs = (0, zs.capitalize)(As.orientation[ss].dimension),
                ks = ts.slider["offset".concat(Cs)],
                os = ts.handle["offset".concat(Cs)];
              ts.setState({
                limit: ks - os,
                grab: os / 2
              })
            }
          })), Xs(Ms(ts), "handleStart", (function(ss) {
            var Cs = ts.props.onChangeStart;
            document.addEventListener("mousemove", ts.handleDrag), document.addEventListener("mouseup", ts.handleEnd), ts.setState({
              active: !0
            }, (function() {
              Cs && Cs(ss)
            }))
          })), Xs(Ms(ts), "handleDrag", (function(ss) {
            ss.stopPropagation();
            var Cs = ts.props.onChange,
              ks = ss.target,
              os = ks.className,
              Es = ks.classList,
              Ps = ks.dataset;
            if (Cs && "rangeslider__labels" !== os) {
              var Os = ts.position(ss);
              Es && Es.contains("rangeslider__label-item") && Ps.value && (Os = parseFloat(Ps.value)), Cs && Cs(Os, ss)
            }
          })), Xs(Ms(ts), "handleEnd", (function(ss) {
            var Cs = ts.props.onChangeComplete;
            ts.setState({
              active: !1
            }, (function() {
              Cs && Cs(ss)
            })), document.removeEventListener("mousemove", ts.handleDrag), document.removeEventListener("mouseup", ts.handleEnd)
          })), Xs(Ms(ts), "handleKeyDown", (function(ss) {
            ss.preventDefault();
            var Cs, ks = ss.keyCode,
              os = ts.props,
              Es = os.value,
              Ps = os.min,
              Os = os.max,
              zs = os.step,
              hs = os.onChange;
            switch (ks) {
              case 38:
              case 39:
                Cs = Es + zs > Os ? Os : Es + zs, hs && hs(Cs, ss);
                break;
              case 37:
              case 40:
                Cs = Es - zs < Ps ? Ps : Es - zs, hs && hs(Cs, ss)
            }
          })), Xs(Ms(ts), "getPositionFromValue", (function(ss) {
            var Cs = ts.state.limit,
              ks = ts.props,
              os = ks.min,
              Es = (ss - os) / (ks.max - os);
            return Math.round(Es * Cs)
          })), Xs(Ms(ts), "getValueFromPosition", (function(ss) {
            var Cs = ts.state.limit,
              ks = ts.props,
              os = ks.orientation,
              Es = ks.min,
              Ps = ks.max,
              Os = ks.step,
              hs = (0, zs.clamp)(ss, 0, Cs) / (Cs || 1),
              ps = Os * Math.round(hs * (Ps - Es) / Os),
              xs = "horizontal" === os ? ps + Es : Ps - ps;
            return (0, zs.clamp)(xs, Es, Ps)
          })), Xs(Ms(ts), "position", (function(ss) {
            var Cs = ts.state.grab,
              ks = ts.props,
              os = ks.orientation,
              Es = ks.reverse,
              Ps = ts.slider,
              Os = As.orientation[os].coordinate,
              hs = Es ? As.orientation[os].reverseDirection : As.orientation[os].direction,
              ps = "client".concat((0, zs.capitalize)(Os)),
              xs = ss.touches ? ss.touches[0][ps] : ss[ps],
              Ds = Ps.getBoundingClientRect()[hs],
              qs = Es ? Ds - xs - Cs : xs - Ds - Cs;
            return ts.getValueFromPosition(qs)
          })), Xs(Ms(ts), "coordinates", (function(ss) {
            var Cs = ts.state,
              ks = Cs.limit,
              os = Cs.grab,
              Es = ts.props.orientation,
              Ps = ts.getValueFromPosition(ss),
              Os = ts.getPositionFromValue(Ps),
              zs = "horizontal" === Es ? Os + os : Os;
            return {
              fill: "horizontal" === Es ? zs : ks - zs,
              handle: zs,
              label: zs
            }
          })), Xs(Ms(ts), "renderLabels", (function(ss) {
            return (0, hs.jsx)("ul", {
              ref: function(ss) {
                ts.labels = ss
              },
              className: (0, os.default)("rangeslider__labels"),
              children: ss
            })
          })), ts.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, ts
        }
        return Cs = Ps, (ts = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new Os.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var ss = this,
              Cs = this.props,
              ts = Cs.value,
              ks = Cs.orientation,
              Es = Cs.className,
              Ps = Cs.tooltip,
              Os = Cs.reverse,
              zs = Cs.labels,
              ps = Cs.min,
              xs = Cs.max,
              qs = Cs.handleLabel,
              fs = this.state.active,
              Hs = As.orientation[ks].dimension,
              Ts = Os ? As.orientation[ks].reverseDirection : As.orientation[ks].direction,
              Ms = this.getPositionFromValue(ts),
              ws = this.coordinates(Ms),
              Ss = Xs({}, Hs, "".concat(ws.fill, "px")),
              us = Xs({}, Ts, "".concat(ws.handle, "px")),
              ns = Ps && fs,
              vs = [],
              ls = Object.keys(zs);
            if (ls.length > 0) {
              var Vs, Gs = Ds(ls = ls.sort((function(ss, Cs) {
                return Os ? ss - Cs : Cs - ss
              })));
              try {
                for (Gs.s(); !(Vs = Gs.n()).done;) {
                  var as = Vs.value,
                    Fs = this.getPositionFromValue(as),
                    Bs = this.coordinates(Fs),
                    bs = Xs({}, Ts, "".concat(Bs.label, "px"));
                  vs.push((0, hs.jsx)("li", {
                    className: (0, os.default)("rangeslider__label-item"),
                    "data-value": as,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: bs,
                    children: this.props.labels[as]
                  }, as))
                }
              } catch (cs) {
                Gs.e(cs)
              } finally {
                Gs.f()
              }
            }
            return (0, hs.jsxs)("div", {
              ref: function(Cs) {
                ss.slider = Cs
              },
              className: (0, os.default)("rangeslider", "rangeslider-".concat(ks), {
                "rangeslider-reverse": Os
              }, Es),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": ps,
              "aria-valuemax": xs,
              "aria-valuenow": ts,
              "aria-orientation": ks,
              children: [(0, hs.jsx)("div", {
                className: "rangeslider__fill",
                style: Ss
              }), (0, hs.jsxs)("div", {
                ref: function(Cs) {
                  ss.handle = Cs
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: us,
                tabIndex: 0,
                children: [ns && (0, hs.jsx)("div", {
                  ref: function(Cs) {
                    ss.tooltip = Cs
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, hs.jsx)("span", {
                    children: this.handleFormat(ts)
                  })
                }), (0, hs.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: qs
                })]
              }), zs && this.renderLabels(vs)]
            })
          }
        }]) && fs(Cs.prototype, ts), ks && fs(Cs, ks), Object.defineProperty(Cs, "prototype", {
          writable: !1
        }), Ps
      }(Es.Component);
    Xs(Ss, "propTypes", {
      min: Ps.default.number,
      max: Ps.default.number,
      step: Ps.default.number,
      value: Ps.default.number,
      orientation: Ps.default.string,
      tooltip: Ps.default.bool,
      reverse: Ps.default.bool,
      labels: Ps.default.object,
      handleLabel: Ps.default.string,
      format: Ps.default.func,
      onChangeStart: Ps.default.func,
      onChange: Ps.default.func,
      onChangeComplete: Ps.default.func
    }), Xs(Ss, "defaultProps", {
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
    var us = Ss;
    Cs.default = us
  },
  6885: (ss, Cs, ts) => {
    var ks;
    Cs.e = void 0;
    var os = ((ks = ts(6890)) && ks.__esModule ? ks : {
      default: ks
    }).default;
    Cs.e = os
  },
  6901: (ss, Cs) => {
    Object.defineProperty(Cs, "__esModule", {
      value: !0
    }), Cs.capitalize = function(ss) {
      return ss.charAt(0).toUpperCase() + ss.substr(1)
    }, Cs.clamp = function(ss, Cs, ts) {
      return Math.min(Math.max(ss, Cs), ts)
    }
  },
  6844: (ss, Cs, ts) => {
    var ks = ts(6851);

    function os() {}

    function Es() {}
    Es.resetWarningCache = os, ss.exports = function() {
      function ss(ss, Cs, ts, os, Es, Ps) {
        if (Ps !== ks) {
          var Os = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Os.name = "Invariant Violation", Os
        }
      }

      function Cs() {
        return ss
      }
      ss.isRequired = ss;
      var ts = {
        array: ss,
        bigint: ss,
        bool: ss,
        func: ss,
        number: ss,
        object: ss,
        string: ss,
        symbol: ss,
        any: ss,
        arrayOf: Cs,
        element: ss,
        elementType: ss,
        instanceOf: Cs,
        node: ss,
        objectOf: Cs,
        oneOf: Cs,
        oneOfType: Cs,
        shape: Cs,
        exact: Cs,
        checkPropTypes: Es,
        resetWarningCache: os
      };
      return ts.PropTypes = ts, ts
    }
  },
  6835: (ss, Cs, ts) => {
    ss.exports = ts(6844)()
  },
  6851: ss => {
    ss.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  6894: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => vs
    });
    var ks = function() {
        if ("undefined" !== typeof Map) return Map;

        function ss(ss, Cs) {
          var ts = -1;
          return ss.some((function(ss, ks) {
            return ss[0] === Cs && (ts = ks, !0)
          })), ts
        }
        return function() {
          function Cs() {
            this.__entries__ = []
          }
          return Object.defineProperty(Cs.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), Cs.prototype.get = function(Cs) {
            var ts = ss(this.__entries__, Cs),
              ks = this.__entries__[ts];
            return ks && ks[1]
          }, Cs.prototype.set = function(Cs, ts) {
            var ks = ss(this.__entries__, Cs);
            ~ks ? this.__entries__[ks][1] = ts : this.__entries__.push([Cs, ts])
          }, Cs.prototype.delete = function(Cs) {
            var ts = this.__entries__,
              ks = ss(ts, Cs);
            ~ks && ts.splice(ks, 1)
          }, Cs.prototype.has = function(Cs) {
            return !!~ss(this.__entries__, Cs)
          }, Cs.prototype.clear = function() {
            this.__entries__.splice(0)
          }, Cs.prototype.forEach = function(ss, Cs) {
            void 0 === Cs && (Cs = null);
            for (var ts = 0, ks = this.__entries__; ts < ks.length; ts++) {
              var os = ks[ts];
              ss.call(Cs, os[1], os[0])
            }
          }, Cs
        }()
      }(),
      os = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      Es = "undefined" !== typeof ts.g && ts.g.Math === Math ? ts.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      Ps = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(Es) : function(ss) {
        return setTimeout((function() {
          return ss(Date.now())
        }), 1e3 / 60)
      };
    var Os = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      zs = "undefined" !== typeof MutationObserver,
      hs = function() {
        function ss() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(ss, Cs) {
            var ts = !1,
              ks = !1,
              os = 0;

            function Es() {
              ts && (ts = !1, ss()), ks && zs()
            }

            function Os() {
              Ps(Es)
            }

            function zs() {
              var ss = Date.now();
              if (ts) {
                if (ss - os < 2) return;
                ks = !0
              } else ts = !0, ks = !1, setTimeout(Os, Cs);
              os = ss
            }
            return zs
          }(this.refresh.bind(this), 20)
        }
        return ss.prototype.addObserver = function(ss) {
          ~this.observers_.indexOf(ss) || this.observers_.push(ss), this.connected_ || this.connect_()
        }, ss.prototype.removeObserver = function(ss) {
          var Cs = this.observers_,
            ts = Cs.indexOf(ss);
          ~ts && Cs.splice(ts, 1), !Cs.length && this.connected_ && this.disconnect_()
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
          os && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), zs ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, ss.prototype.disconnect_ = function() {
          os && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, ss.prototype.onTransitionEnd_ = function(ss) {
          var Cs = ss.propertyName,
            ts = void 0 === Cs ? "" : Cs;
          Os.some((function(ss) {
            return !!~ts.indexOf(ss)
          })) && this.refresh()
        }, ss.getInstance = function() {
          return this.instance_ || (this.instance_ = new ss), this.instance_
        }, ss.instance_ = null, ss
      }(),
      ps = function(ss, Cs) {
        for (var ts = 0, ks = Object.keys(Cs); ts < ks.length; ts++) {
          var os = ks[ts];
          Object.defineProperty(ss, os, {
            value: Cs[os],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return ss
      },
      xs = function(ss) {
        return ss && ss.ownerDocument && ss.ownerDocument.defaultView || Es
      },
      Ds = ws(0, 0, 0, 0);

    function qs(ss) {
      return parseFloat(ss) || 0
    }

    function fs(ss) {
      for (var Cs = [], ts = 1; ts < arguments.length; ts++) Cs[ts - 1] = arguments[ts];
      return Cs.reduce((function(Cs, ts) {
        return Cs + qs(ss["border-" + ts + "-width"])
      }), 0)
    }

    function Hs(ss) {
      var Cs = ss.clientWidth,
        ts = ss.clientHeight;
      if (!Cs && !ts) return Ds;
      var ks = xs(ss).getComputedStyle(ss),
        os = function(ss) {
          for (var Cs = {}, ts = 0, ks = ["top", "right", "bottom", "left"]; ts < ks.length; ts++) {
            var os = ks[ts],
              Es = ss["padding-" + os];
            Cs[os] = qs(Es)
          }
          return Cs
        }(ks),
        Es = os.left + os.right,
        Ps = os.top + os.bottom,
        Os = qs(ks.width),
        zs = qs(ks.height);
      if ("border-box" === ks.boxSizing && (Math.round(Os + Es) !== Cs && (Os -= fs(ks, "left", "right") + Es), Math.round(zs + Ps) !== ts && (zs -= fs(ks, "top", "bottom") + Ps)), ! function(ss) {
          return ss === xs(ss).document.documentElement
        }(ss)) {
        var hs = Math.round(Os + Es) - Cs,
          ps = Math.round(zs + Ps) - ts;
        1 !== Math.abs(hs) && (Os -= hs), 1 !== Math.abs(ps) && (zs -= ps)
      }
      return ws(os.left, os.top, Os, zs)
    }
    var Ts = "undefined" !== typeof SVGGraphicsElement ? function(ss) {
      return ss instanceof xs(ss).SVGGraphicsElement
    } : function(ss) {
      return ss instanceof xs(ss).SVGElement && "function" === typeof ss.getBBox
    };

    function Ms(ss) {
      return os ? Ts(ss) ? function(ss) {
        var Cs = ss.getBBox();
        return ws(0, 0, Cs.width, Cs.height)
      }(ss) : Hs(ss) : Ds
    }

    function ws(ss, Cs, ts, ks) {
      return {
        x: ss,
        y: Cs,
        width: ts,
        height: ks
      }
    }
    var Xs = function() {
        function ss(ss) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = ws(0, 0, 0, 0), this.target = ss
        }
        return ss.prototype.isActive = function() {
          var ss = Ms(this.target);
          return this.contentRect_ = ss, ss.width !== this.broadcastWidth || ss.height !== this.broadcastHeight
        }, ss.prototype.broadcastRect = function() {
          var ss = this.contentRect_;
          return this.broadcastWidth = ss.width, this.broadcastHeight = ss.height, ss
        }, ss
      }(),
      As = function(ss, Cs) {
        var ts = function(ss) {
          var Cs = ss.x,
            ts = ss.y,
            ks = ss.width,
            os = ss.height,
            Es = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            Ps = Object.create(Es.prototype);
          return ps(Ps, {
            x: Cs,
            y: ts,
            width: ks,
            height: os,
            top: ts,
            right: Cs + ks,
            bottom: os + ts,
            left: Cs
          }), Ps
        }(Cs);
        ps(this, {
          target: ss,
          contentRect: ts
        })
      },
      Ss = function() {
        function ss(ss, Cs, ts) {
          if (this.activeObservations_ = [], this.observations_ = new ks, "function" !== typeof ss) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = ss, this.controller_ = Cs, this.callbackCtx_ = ts
        }
        return ss.prototype.observe = function(ss) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(ss instanceof xs(ss).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var Cs = this.observations_;
            Cs.has(ss) || (Cs.set(ss, new Xs(ss)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, ss.prototype.unobserve = function(ss) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(ss instanceof xs(ss).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var Cs = this.observations_;
            Cs.has(ss) && (Cs.delete(ss), Cs.size || this.controller_.removeObserver(this))
          }
        }, ss.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, ss.prototype.gatherActive = function() {
          var ss = this;
          this.clearActive(), this.observations_.forEach((function(Cs) {
            Cs.isActive() && ss.activeObservations_.push(Cs)
          }))
        }, ss.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var ss = this.callbackCtx_,
              Cs = this.activeObservations_.map((function(ss) {
                return new As(ss.target, ss.broadcastRect())
              }));
            this.callback_.call(ss, Cs, ss), this.clearActive()
          }
        }, ss.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, ss.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, ss
      }(),
      us = "undefined" !== typeof WeakMap ? new WeakMap : new ks,
      ns = function ss(Cs) {
        if (!(this instanceof ss)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var ts = hs.getInstance(),
          ks = new Ss(Cs, ts, this);
        us.set(this, ks)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(ss) {
      ns.prototype[ss] = function() {
        var Cs;
        return (Cs = us.get(this))[ss].apply(Cs, arguments)
      }
    }));
    const vs = "undefined" !== typeof Es.ResizeObserver ? Es.ResizeObserver : ns
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);