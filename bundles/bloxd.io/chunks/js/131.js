export const id = 131;
export const ids = [131];
export const modules = {
  6811: (ss, ds, xs) => {
    function fs(ss) {
      return fs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, fs(ss)
    }
    Object.defineProperty(ds, "__esModule", {
      value: !0
    }), ds.default = void 0;
    var Bs = Ns(xs(1311)),
      Gs = function(ss, ds) {
        if (!ds && ss && ss.__esModule) return ss;
        if (null === ss || "object" !== fs(ss) && "function" !== typeof ss) return {
          default: ss
        };
        var xs = qs(ds);
        if (xs && xs.has(ss)) return xs.get(ss);
        var Bs = {},
          Gs = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var Ys in ss)
          if ("default" !== Ys && Object.prototype.hasOwnProperty.call(ss, Ys)) {
            var Xs = Gs ? Object.getOwnPropertyDescriptor(ss, Ys) : null;
            Xs && (Xs.get || Xs.set) ? Object.defineProperty(Bs, Ys, Xs) : Bs[Ys] = ss[Ys]
          } Bs.default = ss, xs && xs.set(ss, Bs);
        return Bs
      }(xs(66)),
      Ys = Ns(xs(6768)),
      Xs = Ns(xs(6815)),
      rs = xs(6818),
      Es = xs(1518);

    function qs(ss) {
      if ("function" !== typeof WeakMap) return null;
      var ds = new WeakMap,
        xs = new WeakMap;
      return (qs = function(ss) {
        return ss ? xs : ds
      })(ss)
    }

    function Ns(ss) {
      return ss && ss.__esModule ? ss : {
        default: ss
      }
    }

    function Ks(ss, ds) {
      var xs = "undefined" !== typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
      if (!xs) {
        if (Array.isArray(ss) || (xs = function(ss, ds) {
            if (!ss) return;
            if ("string" === typeof ss) return ws(ss, ds);
            var xs = Object.prototype.toString.call(ss).slice(8, -1);
            "Object" === xs && ss.constructor && (xs = ss.constructor.name);
            if ("Map" === xs || "Set" === xs) return Array.from(ss);
            if ("Arguments" === xs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xs)) return ws(ss, ds)
          }(ss)) || ds && ss && "number" === typeof ss.length) {
          xs && (ss = xs);
          var fs = 0,
            Bs = function() {};
          return {
            s: Bs,
            n: function() {
              return fs >= ss.length ? {
                done: !0
              } : {
                done: !1,
                value: ss[fs++]
              }
            },
            e: function(ss) {
              throw ss
            },
            f: Bs
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Gs, Ys = !0,
        Xs = !1;
      return {
        s: function() {
          xs = xs.call(ss)
        },
        n: function() {
          var ss = xs.next();
          return Ys = ss.done, ss
        },
        e: function(ss) {
          Xs = !0, Gs = ss
        },
        f: function() {
          try {
            Ys || null == xs.return || xs.return()
          } finally {
            if (Xs) throw Gs
          }
        }
      }
    }

    function ws(ss, ds) {
      (null == ds || ds > ss.length) && (ds = ss.length);
      for (var xs = 0, fs = new Array(ds); xs < ds; xs++) fs[xs] = ss[xs];
      return fs
    }

    function Ls(ss, ds) {
      for (var xs = 0; xs < ds.length; xs++) {
        var fs = ds[xs];
        fs.enumerable = fs.enumerable || !1, fs.configurable = !0, "value" in fs && (fs.writable = !0), Object.defineProperty(ss, fs.key, fs)
      }
    }

    function Vs(ss, ds) {
      return Vs = Object.setPrototypeOf || function(ss, ds) {
        return ss.__proto__ = ds, ss
      }, Vs(ss, ds)
    }

    function Fs(ss) {
      var ds = function() {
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
        var xs, Bs = Os(ss);
        if (ds) {
          var Gs = Os(this).constructor;
          xs = Reflect.construct(Bs, arguments, Gs)
        } else xs = Bs.apply(this, arguments);
        return function(ss, ds) {
          if (ds && ("object" === fs(ds) || "function" === typeof ds)) return ds;
          if (void 0 !== ds) throw new TypeError("Derived constructors may only return object or undefined");
          return is(ss)
        }(this, xs)
      }
    }

    function is(ss) {
      if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return ss
    }

    function Os(ss) {
      return Os = Object.setPrototypeOf ? Object.getPrototypeOf : function(ss) {
        return ss.__proto__ || Object.getPrototypeOf(ss)
      }, Os(ss)
    }

    function ps(ss, ds, xs) {
      return ds in ss ? Object.defineProperty(ss, ds, {
        value: xs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ds] = xs, ss
    }
    var us = {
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
        ! function(ss, ds) {
          if ("function" !== typeof ds && null !== ds) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(ss, "prototype", {
            value: Object.create(ds && ds.prototype, {
              constructor: {
                value: ss,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), ds && Vs(ss, ds)
        }(Ys, ss);
        var ds, xs, fs, Gs = Fs(Ys);

        function Ys(ss, ds) {
          var xs;
          return function(ss, ds) {
            if (!(ss instanceof ds)) throw new TypeError("Cannot call a class as a function")
          }(this, Ys), ps(is(xs = Gs.call(this, ss, ds)), "handleFormat", (function(ss) {
            var ds = xs.props.format;
            return ds ? ds(ss) : ss
          })), ps(is(xs), "handleUpdate", (function() {
            if (xs.slider) {
              var ss = xs.props.orientation,
                ds = (0, rs.capitalize)(us.orientation[ss].dimension),
                fs = xs.slider["offset".concat(ds)],
                Bs = xs.handle["offset".concat(ds)];
              xs.setState({
                limit: fs - Bs,
                grab: Bs / 2
              })
            }
          })), ps(is(xs), "handleStart", (function(ss) {
            var ds = xs.props.onChangeStart;
            document.addEventListener("mousemove", xs.handleDrag), document.addEventListener("mouseup", xs.handleEnd), xs.setState({
              active: !0
            }, (function() {
              ds && ds(ss)
            }))
          })), ps(is(xs), "handleDrag", (function(ss) {
            ss.stopPropagation();
            var ds = xs.props.onChange,
              fs = ss.target,
              Bs = fs.className,
              Gs = fs.classList,
              Ys = fs.dataset;
            if (ds && "rangeslider__labels" !== Bs) {
              var Xs = xs.position(ss);
              Gs && Gs.contains("rangeslider__label-item") && Ys.value && (Xs = parseFloat(Ys.value)), ds && ds(Xs, ss)
            }
          })), ps(is(xs), "handleEnd", (function(ss) {
            var ds = xs.props.onChangeComplete;
            xs.setState({
              active: !1
            }, (function() {
              ds && ds(ss)
            })), document.removeEventListener("mousemove", xs.handleDrag), document.removeEventListener("mouseup", xs.handleEnd)
          })), ps(is(xs), "handleKeyDown", (function(ss) {
            ss.preventDefault();
            var ds, fs = ss.keyCode,
              Bs = xs.props,
              Gs = Bs.value,
              Ys = Bs.min,
              Xs = Bs.max,
              rs = Bs.step,
              Es = Bs.onChange;
            switch (fs) {
              case 38:
              case 39:
                ds = Gs + rs > Xs ? Xs : Gs + rs, Es && Es(ds, ss);
                break;
              case 37:
              case 40:
                ds = Gs - rs < Ys ? Ys : Gs - rs, Es && Es(ds, ss)
            }
          })), ps(is(xs), "getPositionFromValue", (function(ss) {
            var ds = xs.state.limit,
              fs = xs.props,
              Bs = fs.min,
              Gs = (ss - Bs) / (fs.max - Bs);
            return Math.round(Gs * ds)
          })), ps(is(xs), "getValueFromPosition", (function(ss) {
            var ds = xs.state.limit,
              fs = xs.props,
              Bs = fs.orientation,
              Gs = fs.min,
              Ys = fs.max,
              Xs = fs.step,
              Es = (0, rs.clamp)(ss, 0, ds) / (ds || 1),
              qs = Xs * Math.round(Es * (Ys - Gs) / Xs),
              Ns = "horizontal" === Bs ? qs + Gs : Ys - qs;
            return (0, rs.clamp)(Ns, Gs, Ys)
          })), ps(is(xs), "position", (function(ss) {
            var ds = xs.state.grab,
              fs = xs.props,
              Bs = fs.orientation,
              Gs = fs.reverse,
              Ys = xs.slider,
              Xs = us.orientation[Bs].coordinate,
              Es = Gs ? us.orientation[Bs].reverseDirection : us.orientation[Bs].direction,
              qs = "client".concat((0, rs.capitalize)(Xs)),
              Ns = ss.touches ? ss.touches[0][qs] : ss[qs],
              Ks = Ys.getBoundingClientRect()[Es],
              ws = Gs ? Ks - Ns - ds : Ns - Ks - ds;
            return xs.getValueFromPosition(ws)
          })), ps(is(xs), "coordinates", (function(ss) {
            var ds = xs.state,
              fs = ds.limit,
              Bs = ds.grab,
              Gs = xs.props.orientation,
              Ys = xs.getValueFromPosition(ss),
              Xs = xs.getPositionFromValue(Ys),
              rs = "horizontal" === Gs ? Xs + Bs : Xs;
            return {
              fill: "horizontal" === Gs ? rs : fs - rs,
              handle: rs,
              label: rs
            }
          })), ps(is(xs), "renderLabels", (function(ss) {
            return (0, Es.jsx)("ul", {
              ref: function(ss) {
                xs.labels = ss
              },
              className: (0, Bs.default)("rangeslider__labels"),
              children: ss
            })
          })), xs.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, xs
        }
        return ds = Ys, (xs = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new Xs.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var ss = this,
              ds = this.props,
              xs = ds.value,
              fs = ds.orientation,
              Gs = ds.className,
              Ys = ds.tooltip,
              Xs = ds.reverse,
              rs = ds.labels,
              qs = ds.min,
              Ns = ds.max,
              ws = ds.handleLabel,
              Ls = this.state.active,
              Vs = us.orientation[fs].dimension,
              Fs = Xs ? us.orientation[fs].reverseDirection : us.orientation[fs].direction,
              is = this.getPositionFromValue(xs),
              Os = this.coordinates(is),
              gs = ps({}, Vs, "".concat(Os.fill, "px")),
              es = ps({}, Fs, "".concat(Os.handle, "px")),
              Rs = Ys && Ls,
              Ss = [],
              bs = Object.keys(rs);
            if (bs.length > 0) {
              var Ws, cs = Ks(bs = bs.sort((function(ss, ds) {
                return Xs ? ss - ds : ds - ss
              })));
              try {
                for (cs.s(); !(Ws = cs.n()).done;) {
                  var Hs = Ws.value,
                    vs = this.getPositionFromValue(Hs),
                    Us = this.coordinates(vs),
                    Ts = ps({}, Fs, "".concat(Us.label, "px"));
                  Ss.push((0, Es.jsx)("li", {
                    className: (0, Bs.default)("rangeslider__label-item"),
                    "data-value": Hs,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: Ts,
                    children: this.props.labels[Hs]
                  }, Hs))
                }
              } catch (ys) {
                cs.e(ys)
              } finally {
                cs.f()
              }
            }
            return (0, Es.jsxs)("div", {
              ref: function(ds) {
                ss.slider = ds
              },
              className: (0, Bs.default)("rangeslider", "rangeslider-".concat(fs), {
                "rangeslider-reverse": Xs
              }, Gs),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": qs,
              "aria-valuemax": Ns,
              "aria-valuenow": xs,
              "aria-orientation": fs,
              children: [(0, Es.jsx)("div", {
                className: "rangeslider__fill",
                style: gs
              }), (0, Es.jsxs)("div", {
                ref: function(ds) {
                  ss.handle = ds
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: es,
                tabIndex: 0,
                children: [Rs && (0, Es.jsx)("div", {
                  ref: function(ds) {
                    ss.tooltip = ds
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, Es.jsx)("span", {
                    children: this.handleFormat(xs)
                  })
                }), (0, Es.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: ws
                })]
              }), rs && this.renderLabels(Ss)]
            })
          }
        }]) && Ls(ds.prototype, xs), fs && Ls(ds, fs), Object.defineProperty(ds, "prototype", {
          writable: !1
        }), Ys
      }(Gs.Component);
    ps(gs, "propTypes", {
      min: Ys.default.number,
      max: Ys.default.number,
      step: Ys.default.number,
      value: Ys.default.number,
      orientation: Ys.default.string,
      tooltip: Ys.default.bool,
      reverse: Ys.default.bool,
      labels: Ys.default.object,
      handleLabel: Ys.default.string,
      format: Ys.default.func,
      onChangeStart: Ys.default.func,
      onChange: Ys.default.func,
      onChangeComplete: Ys.default.func
    }), ps(gs, "defaultProps", {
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
    var es = gs;
    ds.default = es
  },
  6802: (ss, ds, xs) => {
    var fs;
    ds.b = void 0;
    var Bs = ((fs = xs(6811)) && fs.__esModule ? fs : {
      default: fs
    }).default;
    ds.b = Bs
  },
  6818: (ss, ds) => {
    Object.defineProperty(ds, "__esModule", {
      value: !0
    }), ds.capitalize = function(ss) {
      return ss.charAt(0).toUpperCase() + ss.substr(1)
    }, ds.clamp = function(ss, ds, xs) {
      return Math.min(Math.max(ss, ds), xs)
    }
  },
  6770: (ss, ds, xs) => {
    var fs = xs(6778);

    function Bs() {}

    function Gs() {}
    Gs.resetWarningCache = Bs, ss.exports = function() {
      function ss(ss, ds, xs, Bs, Gs, Ys) {
        if (Ys !== fs) {
          var Xs = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Xs.name = "Invariant Violation", Xs
        }
      }

      function ds() {
        return ss
      }
      ss.isRequired = ss;
      var xs = {
        array: ss,
        bigint: ss,
        bool: ss,
        func: ss,
        number: ss,
        object: ss,
        string: ss,
        symbol: ss,
        any: ss,
        arrayOf: ds,
        element: ss,
        elementType: ss,
        instanceOf: ds,
        node: ss,
        objectOf: ds,
        oneOf: ds,
        oneOfType: ds,
        shape: ds,
        exact: ds,
        checkPropTypes: Gs,
        resetWarningCache: Bs
      };
      return xs.PropTypes = xs, xs
    }
  },
  6768: (ss, ds, xs) => {
    ss.exports = xs(6770)()
  },
  6778: ss => {
    ss.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  6815: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => Ss
    });
    var fs = function() {
        if ("undefined" !== typeof Map) return Map;

        function ss(ss, ds) {
          var xs = -1;
          return ss.some((function(ss, fs) {
            return ss[0] === ds && (xs = fs, !0)
          })), xs
        }
        return function() {
          function ds() {
            this.__entries__ = []
          }
          return Object.defineProperty(ds.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), ds.prototype.get = function(ds) {
            var xs = ss(this.__entries__, ds),
              fs = this.__entries__[xs];
            return fs && fs[1]
          }, ds.prototype.set = function(ds, xs) {
            var fs = ss(this.__entries__, ds);
            ~fs ? this.__entries__[fs][1] = xs : this.__entries__.push([ds, xs])
          }, ds.prototype.delete = function(ds) {
            var xs = this.__entries__,
              fs = ss(xs, ds);
            ~fs && xs.splice(fs, 1)
          }, ds.prototype.has = function(ds) {
            return !!~ss(this.__entries__, ds)
          }, ds.prototype.clear = function() {
            this.__entries__.splice(0)
          }, ds.prototype.forEach = function(ss, ds) {
            void 0 === ds && (ds = null);
            for (var xs = 0, fs = this.__entries__; xs < fs.length; xs++) {
              var Bs = fs[xs];
              ss.call(ds, Bs[1], Bs[0])
            }
          }, ds
        }()
      }(),
      Bs = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      Gs = "undefined" !== typeof xs.g && xs.g.Math === Math ? xs.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      Ys = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(Gs) : function(ss) {
        return setTimeout((function() {
          return ss(Date.now())
        }), 1e3 / 60)
      };
    var Xs = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      rs = "undefined" !== typeof MutationObserver,
      Es = function() {
        function ss() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(ss, ds) {
            var xs = !1,
              fs = !1,
              Bs = 0;

            function Gs() {
              xs && (xs = !1, ss()), fs && rs()
            }

            function Xs() {
              Ys(Gs)
            }

            function rs() {
              var ss = Date.now();
              if (xs) {
                if (ss - Bs < 2) return;
                fs = !0
              } else xs = !0, fs = !1, setTimeout(Xs, ds);
              Bs = ss
            }
            return rs
          }(this.refresh.bind(this), 20)
        }
        return ss.prototype.addObserver = function(ss) {
          ~this.observers_.indexOf(ss) || this.observers_.push(ss), this.connected_ || this.connect_()
        }, ss.prototype.removeObserver = function(ss) {
          var ds = this.observers_,
            xs = ds.indexOf(ss);
          ~xs && ds.splice(xs, 1), !ds.length && this.connected_ && this.disconnect_()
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
          Bs && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), rs ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, ss.prototype.disconnect_ = function() {
          Bs && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, ss.prototype.onTransitionEnd_ = function(ss) {
          var ds = ss.propertyName,
            xs = void 0 === ds ? "" : ds;
          Xs.some((function(ss) {
            return !!~xs.indexOf(ss)
          })) && this.refresh()
        }, ss.getInstance = function() {
          return this.instance_ || (this.instance_ = new ss), this.instance_
        }, ss.instance_ = null, ss
      }(),
      qs = function(ss, ds) {
        for (var xs = 0, fs = Object.keys(ds); xs < fs.length; xs++) {
          var Bs = fs[xs];
          Object.defineProperty(ss, Bs, {
            value: ds[Bs],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return ss
      },
      Ns = function(ss) {
        return ss && ss.ownerDocument && ss.ownerDocument.defaultView || Gs
      },
      Ks = Os(0, 0, 0, 0);

    function ws(ss) {
      return parseFloat(ss) || 0
    }

    function Ls(ss) {
      for (var ds = [], xs = 1; xs < arguments.length; xs++) ds[xs - 1] = arguments[xs];
      return ds.reduce((function(ds, xs) {
        return ds + ws(ss["border-" + xs + "-width"])
      }), 0)
    }

    function Vs(ss) {
      var ds = ss.clientWidth,
        xs = ss.clientHeight;
      if (!ds && !xs) return Ks;
      var fs = Ns(ss).getComputedStyle(ss),
        Bs = function(ss) {
          for (var ds = {}, xs = 0, fs = ["top", "right", "bottom", "left"]; xs < fs.length; xs++) {
            var Bs = fs[xs],
              Gs = ss["padding-" + Bs];
            ds[Bs] = ws(Gs)
          }
          return ds
        }(fs),
        Gs = Bs.left + Bs.right,
        Ys = Bs.top + Bs.bottom,
        Xs = ws(fs.width),
        rs = ws(fs.height);
      if ("border-box" === fs.boxSizing && (Math.round(Xs + Gs) !== ds && (Xs -= Ls(fs, "left", "right") + Gs), Math.round(rs + Ys) !== xs && (rs -= Ls(fs, "top", "bottom") + Ys)), ! function(ss) {
          return ss === Ns(ss).document.documentElement
        }(ss)) {
        var Es = Math.round(Xs + Gs) - ds,
          qs = Math.round(rs + Ys) - xs;
        1 !== Math.abs(Es) && (Xs -= Es), 1 !== Math.abs(qs) && (rs -= qs)
      }
      return Os(Bs.left, Bs.top, Xs, rs)
    }
    var Fs = "undefined" !== typeof SVGGraphicsElement ? function(ss) {
      return ss instanceof Ns(ss).SVGGraphicsElement
    } : function(ss) {
      return ss instanceof Ns(ss).SVGElement && "function" === typeof ss.getBBox
    };

    function is(ss) {
      return Bs ? Fs(ss) ? function(ss) {
        var ds = ss.getBBox();
        return Os(0, 0, ds.width, ds.height)
      }(ss) : Vs(ss) : Ks
    }

    function Os(ss, ds, xs, fs) {
      return {
        x: ss,
        y: ds,
        width: xs,
        height: fs
      }
    }
    var ps = function() {
        function ss(ss) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = Os(0, 0, 0, 0), this.target = ss
        }
        return ss.prototype.isActive = function() {
          var ss = is(this.target);
          return this.contentRect_ = ss, ss.width !== this.broadcastWidth || ss.height !== this.broadcastHeight
        }, ss.prototype.broadcastRect = function() {
          var ss = this.contentRect_;
          return this.broadcastWidth = ss.width, this.broadcastHeight = ss.height, ss
        }, ss
      }(),
      us = function(ss, ds) {
        var xs = function(ss) {
          var ds = ss.x,
            xs = ss.y,
            fs = ss.width,
            Bs = ss.height,
            Gs = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            Ys = Object.create(Gs.prototype);
          return qs(Ys, {
            x: ds,
            y: xs,
            width: fs,
            height: Bs,
            top: xs,
            right: ds + fs,
            bottom: Bs + xs,
            left: ds
          }), Ys
        }(ds);
        qs(this, {
          target: ss,
          contentRect: xs
        })
      },
      gs = function() {
        function ss(ss, ds, xs) {
          if (this.activeObservations_ = [], this.observations_ = new fs, "function" !== typeof ss) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = ss, this.controller_ = ds, this.callbackCtx_ = xs
        }
        return ss.prototype.observe = function(ss) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(ss instanceof Ns(ss).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var ds = this.observations_;
            ds.has(ss) || (ds.set(ss, new ps(ss)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, ss.prototype.unobserve = function(ss) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(ss instanceof Ns(ss).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var ds = this.observations_;
            ds.has(ss) && (ds.delete(ss), ds.size || this.controller_.removeObserver(this))
          }
        }, ss.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, ss.prototype.gatherActive = function() {
          var ss = this;
          this.clearActive(), this.observations_.forEach((function(ds) {
            ds.isActive() && ss.activeObservations_.push(ds)
          }))
        }, ss.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var ss = this.callbackCtx_,
              ds = this.activeObservations_.map((function(ss) {
                return new us(ss.target, ss.broadcastRect())
              }));
            this.callback_.call(ss, ds, ss), this.clearActive()
          }
        }, ss.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, ss.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, ss
      }(),
      es = "undefined" !== typeof WeakMap ? new WeakMap : new fs,
      Rs = function ss(ds) {
        if (!(this instanceof ss)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var xs = Es.getInstance(),
          fs = new gs(ds, xs, this);
        es.set(this, fs)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(ss) {
      Rs.prototype[ss] = function() {
        var ds;
        return (ds = es.get(this))[ss].apply(ds, arguments)
      }
    }));
    const Ss = "undefined" !== typeof Gs.ResizeObserver ? Gs.ResizeObserver : Rs
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);