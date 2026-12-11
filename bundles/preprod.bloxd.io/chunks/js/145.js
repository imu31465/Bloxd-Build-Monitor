export const id = 145;
export const ids = [145];
export const modules = {
  9118: (xx, Ex, Hx) => {
    function Kx(xx) {
      return Kx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, Kx(xx)
    }
    Object.defineProperty(Ex, "__esModule", {
      value: !0
    }), Ex.default = void 0;
    var rx = px(Hx(1311)),
      vx = function(xx, Ex) {
        if (!Ex && xx && xx.__esModule) return xx;
        if (null === xx || "object" !== Kx(xx) && "function" !== typeof xx) return {
          default: xx
        };
        var Hx = Tx(Ex);
        if (Hx && Hx.has(xx)) return Hx.get(xx);
        var rx = {},
          vx = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var Bx in xx)
          if ("default" !== Bx && Object.prototype.hasOwnProperty.call(xx, Bx)) {
            var ox = vx ? Object.getOwnPropertyDescriptor(xx, Bx) : null;
            ox && (ox.get || ox.set) ? Object.defineProperty(rx, Bx, ox) : rx[Bx] = xx[Bx]
          } rx.default = xx, Hx && Hx.set(xx, rx);
        return rx
      }(Hx(76)),
      Bx = px(Hx(7360)),
      ox = px(Hx(9124)),
      fx = Hx(9132),
      cx = Hx(1482);

    function Tx(xx) {
      if ("function" !== typeof WeakMap) return null;
      var Ex = new WeakMap,
        Hx = new WeakMap;
      return (Tx = function(xx) {
        return xx ? Hx : Ex
      })(xx)
    }

    function px(xx) {
      return xx && xx.__esModule ? xx : {
        default: xx
      }
    }

    function hx(xx, Ex) {
      var Hx = "undefined" !== typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
      if (!Hx) {
        if (Array.isArray(xx) || (Hx = function(xx, Ex) {
            if (!xx) return;
            if ("string" === typeof xx) return Px(xx, Ex);
            var Hx = Object.prototype.toString.call(xx).slice(8, -1);
            "Object" === Hx && xx.constructor && (Hx = xx.constructor.name);
            if ("Map" === Hx || "Set" === Hx) return Array.from(xx);
            if ("Arguments" === Hx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Hx)) return Px(xx, Ex)
          }(xx)) || Ex && xx && "number" === typeof xx.length) {
          Hx && (xx = Hx);
          var Kx = 0,
            rx = function() {};
          return {
            s: rx,
            n: function() {
              return Kx >= xx.length ? {
                done: !0
              } : {
                done: !1,
                value: xx[Kx++]
              }
            },
            e: function(xx) {
              throw xx
            },
            f: rx
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var vx, Bx = !0,
        ox = !1;
      return {
        s: function() {
          Hx = Hx.call(xx)
        },
        n: function() {
          var xx = Hx.next();
          return Bx = xx.done, xx
        },
        e: function(xx) {
          ox = !0, vx = xx
        },
        f: function() {
          try {
            Bx || null == Hx.return || Hx.return()
          } finally {
            if (ox) throw vx
          }
        }
      }
    }

    function Px(xx, Ex) {
      (null == Ex || Ex > xx.length) && (Ex = xx.length);
      for (var Hx = 0, Kx = new Array(Ex); Hx < Ex; Hx++) Kx[Hx] = xx[Hx];
      return Kx
    }

    function Zx(xx, Ex) {
      for (var Hx = 0; Hx < Ex.length; Hx++) {
        var Kx = Ex[Hx];
        Kx.enumerable = Kx.enumerable || !1, Kx.configurable = !0, "value" in Kx && (Kx.writable = !0), Object.defineProperty(xx, Kx.key, Kx)
      }
    }

    function jx(xx, Ex) {
      return jx = Object.setPrototypeOf || function(xx, Ex) {
        return xx.__proto__ = Ex, xx
      }, jx(xx, Ex)
    }

    function Yx(xx) {
      var Ex = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (xx) {
          return !1
        }
      }();
      return function() {
        var Hx, rx = dx(xx);
        if (Ex) {
          var vx = dx(this).constructor;
          Hx = Reflect.construct(rx, arguments, vx)
        } else Hx = rx.apply(this, arguments);
        return function(xx, Ex) {
          if (Ex && ("object" === Kx(Ex) || "function" === typeof Ex)) return Ex;
          if (void 0 !== Ex) throw new TypeError("Derived constructors may only return object or undefined");
          return Sx(xx)
        }(this, Hx)
      }
    }

    function Sx(xx) {
      if (void 0 === xx) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return xx
    }

    function dx(xx) {
      return dx = Object.setPrototypeOf ? Object.getPrototypeOf : function(xx) {
        return xx.__proto__ || Object.getPrototypeOf(xx)
      }, dx(xx)
    }

    function Gx(xx, Ex, Hx) {
      return Ex in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }
    var ux = {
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
      ax = function(xx) {
        ! function(xx, Ex) {
          if ("function" !== typeof Ex && null !== Ex) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(xx, "prototype", {
            value: Object.create(Ex && Ex.prototype, {
              constructor: {
                value: xx,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), Ex && jx(xx, Ex)
        }(Bx, xx);
        var Ex, Hx, Kx, vx = Yx(Bx);

        function Bx(xx, Ex) {
          var Hx;
          return function(xx, Ex) {
            if (!(xx instanceof Ex)) throw new TypeError("Cannot call a class as a function")
          }(this, Bx), Gx(Sx(Hx = vx.call(this, xx, Ex)), "handleFormat", (function(xx) {
            var Ex = Hx.props.format;
            return Ex ? Ex(xx) : xx
          })), Gx(Sx(Hx), "handleUpdate", (function() {
            if (Hx.slider) {
              var xx = Hx.props.orientation,
                Ex = (0, fx.capitalize)(ux.orientation[xx].dimension),
                Kx = Hx.slider["offset".concat(Ex)],
                rx = Hx.handle["offset".concat(Ex)];
              Hx.setState({
                limit: Kx - rx,
                grab: rx / 2
              })
            }
          })), Gx(Sx(Hx), "handleStart", (function(xx) {
            var Ex = Hx.props.onChangeStart;
            document.addEventListener("mousemove", Hx.handleDrag), document.addEventListener("mouseup", Hx.handleEnd), Hx.setState({
              active: !0
            }, (function() {
              Ex && Ex(xx)
            }))
          })), Gx(Sx(Hx), "handleDrag", (function(xx) {
            xx.stopPropagation();
            var Ex = Hx.props.onChange,
              Kx = xx.target,
              rx = Kx.className,
              vx = Kx.classList,
              Bx = Kx.dataset;
            if (Ex && "rangeslider__labels" !== rx) {
              var ox = Hx.position(xx);
              vx && vx.contains("rangeslider__label-item") && Bx.value && (ox = parseFloat(Bx.value)), Ex && Ex(ox, xx)
            }
          })), Gx(Sx(Hx), "handleEnd", (function(xx) {
            var Ex = Hx.props.onChangeComplete;
            Hx.setState({
              active: !1
            }, (function() {
              Ex && Ex(xx)
            })), document.removeEventListener("mousemove", Hx.handleDrag), document.removeEventListener("mouseup", Hx.handleEnd)
          })), Gx(Sx(Hx), "handleKeyDown", (function(xx) {
            xx.preventDefault();
            var Ex, Kx = xx.keyCode,
              rx = Hx.props,
              vx = rx.value,
              Bx = rx.min,
              ox = rx.max,
              fx = rx.step,
              cx = rx.onChange;
            switch (Kx) {
              case 38:
              case 39:
                Ex = vx + fx > ox ? ox : vx + fx, cx && cx(Ex, xx);
                break;
              case 37:
              case 40:
                Ex = vx - fx < Bx ? Bx : vx - fx, cx && cx(Ex, xx)
            }
          })), Gx(Sx(Hx), "getPositionFromValue", (function(xx) {
            var Ex = Hx.state.limit,
              Kx = Hx.props,
              rx = Kx.min,
              vx = (xx - rx) / (Kx.max - rx);
            return Math.round(vx * Ex)
          })), Gx(Sx(Hx), "getValueFromPosition", (function(xx) {
            var Ex = Hx.state.limit,
              Kx = Hx.props,
              rx = Kx.orientation,
              vx = Kx.min,
              Bx = Kx.max,
              ox = Kx.step,
              cx = (0, fx.clamp)(xx, 0, Ex) / (Ex || 1),
              Tx = ox * Math.round(cx * (Bx - vx) / ox),
              px = "horizontal" === rx ? Tx + vx : Bx - Tx;
            return (0, fx.clamp)(px, vx, Bx)
          })), Gx(Sx(Hx), "position", (function(xx) {
            var Ex = Hx.state.grab,
              Kx = Hx.props,
              rx = Kx.orientation,
              vx = Kx.reverse,
              Bx = Hx.slider,
              ox = ux.orientation[rx].coordinate,
              cx = vx ? ux.orientation[rx].reverseDirection : ux.orientation[rx].direction,
              Tx = "client".concat((0, fx.capitalize)(ox)),
              px = xx.touches ? xx.touches[0][Tx] : xx[Tx],
              hx = Bx.getBoundingClientRect()[cx],
              Px = vx ? hx - px - Ex : px - hx - Ex;
            return Hx.getValueFromPosition(Px)
          })), Gx(Sx(Hx), "coordinates", (function(xx) {
            var Ex = Hx.state,
              Kx = Ex.limit,
              rx = Ex.grab,
              vx = Hx.props.orientation,
              Bx = Hx.getValueFromPosition(xx),
              ox = Hx.getPositionFromValue(Bx),
              fx = "horizontal" === vx ? ox + rx : ox;
            return {
              fill: "horizontal" === vx ? fx : Kx - fx,
              handle: fx,
              label: fx
            }
          })), Gx(Sx(Hx), "renderLabels", (function(xx) {
            return (0, cx.jsx)("ul", {
              ref: function(xx) {
                Hx.labels = xx
              },
              className: (0, rx.default)("rangeslider__labels"),
              children: xx
            })
          })), Hx.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, Hx
        }
        return Ex = Bx, (Hx = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new ox.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var xx = this,
              Ex = this.props,
              Hx = Ex.value,
              Kx = Ex.orientation,
              vx = Ex.className,
              Bx = Ex.tooltip,
              ox = Ex.reverse,
              fx = Ex.labels,
              Tx = Ex.min,
              px = Ex.max,
              Px = Ex.handleLabel,
              Zx = this.state.active,
              jx = ux.orientation[Kx].dimension,
              Yx = ox ? ux.orientation[Kx].reverseDirection : ux.orientation[Kx].direction,
              Sx = this.getPositionFromValue(Hx),
              dx = this.coordinates(Sx),
              ax = Gx({}, jx, "".concat(dx.fill, "px")),
              Rx = Gx({}, Yx, "".concat(dx.handle, "px")),
              tx = Bx && Zx,
              Ax = [],
              bx = Object.keys(fx);
            if (bx.length > 0) {
              var Qx, nx = hx(bx = bx.sort((function(xx, Ex) {
                return ox ? xx - Ex : Ex - xx
              })));
              try {
                for (nx.s(); !(Qx = nx.n()).done;) {
                  var wx = Qx.value,
                    Dx = this.getPositionFromValue(wx),
                    Fx = this.coordinates(Dx),
                    Xx = Gx({}, Yx, "".concat(Fx.label, "px"));
                  Ax.push((0, cx.jsx)("li", {
                    className: (0, rx.default)("rangeslider__label-item"),
                    "data-value": wx,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: Xx,
                    children: this.props.labels[wx]
                  }, wx))
                }
              } catch (qx) {
                nx.e(qx)
              } finally {
                nx.f()
              }
            }
            return (0, cx.jsxs)("div", {
              ref: function(Ex) {
                xx.slider = Ex
              },
              className: (0, rx.default)("rangeslider", "rangeslider-".concat(Kx), {
                "rangeslider-reverse": ox
              }, vx),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": Tx,
              "aria-valuemax": px,
              "aria-valuenow": Hx,
              "aria-orientation": Kx,
              children: [(0, cx.jsx)("div", {
                className: "rangeslider__fill",
                style: ax
              }), (0, cx.jsxs)("div", {
                ref: function(Ex) {
                  xx.handle = Ex
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: Rx,
                tabIndex: 0,
                children: [tx && (0, cx.jsx)("div", {
                  ref: function(Ex) {
                    xx.tooltip = Ex
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, cx.jsx)("span", {
                    children: this.handleFormat(Hx)
                  })
                }), (0, cx.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: Px
                })]
              }), fx && this.renderLabels(Ax)]
            })
          }
        }]) && Zx(Ex.prototype, Hx), Kx && Zx(Ex, Kx), Object.defineProperty(Ex, "prototype", {
          writable: !1
        }), Bx
      }(vx.Component);
    Gx(ax, "propTypes", {
      min: Bx.default.number,
      max: Bx.default.number,
      step: Bx.default.number,
      value: Bx.default.number,
      orientation: Bx.default.string,
      tooltip: Bx.default.bool,
      reverse: Bx.default.bool,
      labels: Bx.default.object,
      handleLabel: Bx.default.string,
      format: Bx.default.func,
      onChangeStart: Bx.default.func,
      onChange: Bx.default.func,
      onChangeComplete: Bx.default.func
    }), Gx(ax, "defaultProps", {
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
    var Rx = ax;
    Ex.default = Rx
  },
  9112: (xx, Ex, Hx) => {
    var Kx;
    Ex.e = void 0;
    var rx = ((Kx = Hx(9118)) && Kx.__esModule ? Kx : {
      default: Kx
    }).default;
    Ex.e = rx
  },
  9132: (xx, Ex) => {
    Object.defineProperty(Ex, "__esModule", {
      value: !0
    }), Ex.capitalize = function(xx) {
      return xx.charAt(0).toUpperCase() + xx.substr(1)
    }, Ex.clamp = function(xx, Ex, Hx) {
      return Math.min(Math.max(xx, Ex), Hx)
    }
  },
  7367: (xx, Ex, Hx) => {
    var Kx = Hx(7370);

    function rx() {}

    function vx() {}
    vx.resetWarningCache = rx, xx.exports = function() {
      function xx(xx, Ex, Hx, rx, vx, Bx) {
        if (Bx !== Kx) {
          var ox = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw ox.name = "Invariant Violation", ox
        }
      }

      function Ex() {
        return xx
      }
      xx.isRequired = xx;
      var Hx = {
        array: xx,
        bigint: xx,
        bool: xx,
        func: xx,
        number: xx,
        object: xx,
        string: xx,
        symbol: xx,
        any: xx,
        arrayOf: Ex,
        element: xx,
        elementType: xx,
        instanceOf: Ex,
        node: xx,
        objectOf: Ex,
        oneOf: Ex,
        oneOfType: Ex,
        shape: Ex,
        exact: Ex,
        checkPropTypes: vx,
        resetWarningCache: rx
      };
      return Hx.PropTypes = Hx, Hx
    }
  },
  7360: (xx, Ex, Hx) => {
    xx.exports = Hx(7367)()
  },
  7370: xx => {
    xx.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9124: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => Ax
    });
    var Kx = function() {
        if ("undefined" !== typeof Map) return Map;

        function xx(xx, Ex) {
          var Hx = -1;
          return xx.some((function(xx, Kx) {
            return xx[0] === Ex && (Hx = Kx, !0)
          })), Hx
        }
        return function() {
          function Ex() {
            this.__entries__ = []
          }
          return Object.defineProperty(Ex.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), Ex.prototype.get = function(Ex) {
            var Hx = xx(this.__entries__, Ex),
              Kx = this.__entries__[Hx];
            return Kx && Kx[1]
          }, Ex.prototype.set = function(Ex, Hx) {
            var Kx = xx(this.__entries__, Ex);
            ~Kx ? this.__entries__[Kx][1] = Hx : this.__entries__.push([Ex, Hx])
          }, Ex.prototype.delete = function(Ex) {
            var Hx = this.__entries__,
              Kx = xx(Hx, Ex);
            ~Kx && Hx.splice(Kx, 1)
          }, Ex.prototype.has = function(Ex) {
            return !!~xx(this.__entries__, Ex)
          }, Ex.prototype.clear = function() {
            this.__entries__.splice(0)
          }, Ex.prototype.forEach = function(xx, Ex) {
            void 0 === Ex && (Ex = null);
            for (var Hx = 0, Kx = this.__entries__; Hx < Kx.length; Hx++) {
              var rx = Kx[Hx];
              xx.call(Ex, rx[1], rx[0])
            }
          }, Ex
        }()
      }(),
      rx = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      vx = "undefined" !== typeof Hx.g && Hx.g.Math === Math ? Hx.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      Bx = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(vx) : function(xx) {
        return setTimeout((function() {
          return xx(Date.now())
        }), 1e3 / 60)
      };
    var ox = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      fx = "undefined" !== typeof MutationObserver,
      cx = function() {
        function xx() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(xx, Ex) {
            var Hx = !1,
              Kx = !1,
              rx = 0;

            function vx() {
              Hx && (Hx = !1, xx()), Kx && fx()
            }

            function ox() {
              Bx(vx)
            }

            function fx() {
              var xx = Date.now();
              if (Hx) {
                if (xx - rx < 2) return;
                Kx = !0
              } else Hx = !0, Kx = !1, setTimeout(ox, Ex);
              rx = xx
            }
            return fx
          }(this.refresh.bind(this), 20)
        }
        return xx.prototype.addObserver = function(xx) {
          ~this.observers_.indexOf(xx) || this.observers_.push(xx), this.connected_ || this.connect_()
        }, xx.prototype.removeObserver = function(xx) {
          var Ex = this.observers_,
            Hx = Ex.indexOf(xx);
          ~Hx && Ex.splice(Hx, 1), !Ex.length && this.connected_ && this.disconnect_()
        }, xx.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, xx.prototype.updateObservers_ = function() {
          var xx = this.observers_.filter((function(xx) {
            return xx.gatherActive(), xx.hasActive()
          }));
          return xx.forEach((function(xx) {
            return xx.broadcastActive()
          })), xx.length > 0
        }, xx.prototype.connect_ = function() {
          rx && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), fx ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, xx.prototype.disconnect_ = function() {
          rx && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, xx.prototype.onTransitionEnd_ = function(xx) {
          var Ex = xx.propertyName,
            Hx = void 0 === Ex ? "" : Ex;
          ox.some((function(xx) {
            return !!~Hx.indexOf(xx)
          })) && this.refresh()
        }, xx.getInstance = function() {
          return this.instance_ || (this.instance_ = new xx), this.instance_
        }, xx.instance_ = null, xx
      }(),
      Tx = function(xx, Ex) {
        for (var Hx = 0, Kx = Object.keys(Ex); Hx < Kx.length; Hx++) {
          var rx = Kx[Hx];
          Object.defineProperty(xx, rx, {
            value: Ex[rx],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return xx
      },
      px = function(xx) {
        return xx && xx.ownerDocument && xx.ownerDocument.defaultView || vx
      },
      hx = dx(0, 0, 0, 0);

    function Px(xx) {
      return parseFloat(xx) || 0
    }

    function Zx(xx) {
      for (var Ex = [], Hx = 1; Hx < arguments.length; Hx++) Ex[Hx - 1] = arguments[Hx];
      return Ex.reduce((function(Ex, Hx) {
        return Ex + Px(xx["border-" + Hx + "-width"])
      }), 0)
    }

    function jx(xx) {
      var Ex = xx.clientWidth,
        Hx = xx.clientHeight;
      if (!Ex && !Hx) return hx;
      var Kx = px(xx).getComputedStyle(xx),
        rx = function(xx) {
          for (var Ex = {}, Hx = 0, Kx = ["top", "right", "bottom", "left"]; Hx < Kx.length; Hx++) {
            var rx = Kx[Hx],
              vx = xx["padding-" + rx];
            Ex[rx] = Px(vx)
          }
          return Ex
        }(Kx),
        vx = rx.left + rx.right,
        Bx = rx.top + rx.bottom,
        ox = Px(Kx.width),
        fx = Px(Kx.height);
      if ("border-box" === Kx.boxSizing && (Math.round(ox + vx) !== Ex && (ox -= Zx(Kx, "left", "right") + vx), Math.round(fx + Bx) !== Hx && (fx -= Zx(Kx, "top", "bottom") + Bx)), ! function(xx) {
          return xx === px(xx).document.documentElement
        }(xx)) {
        var cx = Math.round(ox + vx) - Ex,
          Tx = Math.round(fx + Bx) - Hx;
        1 !== Math.abs(cx) && (ox -= cx), 1 !== Math.abs(Tx) && (fx -= Tx)
      }
      return dx(rx.left, rx.top, ox, fx)
    }
    var Yx = "undefined" !== typeof SVGGraphicsElement ? function(xx) {
      return xx instanceof px(xx).SVGGraphicsElement
    } : function(xx) {
      return xx instanceof px(xx).SVGElement && "function" === typeof xx.getBBox
    };

    function Sx(xx) {
      return rx ? Yx(xx) ? function(xx) {
        var Ex = xx.getBBox();
        return dx(0, 0, Ex.width, Ex.height)
      }(xx) : jx(xx) : hx
    }

    function dx(xx, Ex, Hx, Kx) {
      return {
        x: xx,
        y: Ex,
        width: Hx,
        height: Kx
      }
    }
    var Gx = function() {
        function xx(xx) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = dx(0, 0, 0, 0), this.target = xx
        }
        return xx.prototype.isActive = function() {
          var xx = Sx(this.target);
          return this.contentRect_ = xx, xx.width !== this.broadcastWidth || xx.height !== this.broadcastHeight
        }, xx.prototype.broadcastRect = function() {
          var xx = this.contentRect_;
          return this.broadcastWidth = xx.width, this.broadcastHeight = xx.height, xx
        }, xx
      }(),
      ux = function(xx, Ex) {
        var Hx = function(xx) {
          var Ex = xx.x,
            Hx = xx.y,
            Kx = xx.width,
            rx = xx.height,
            vx = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            Bx = Object.create(vx.prototype);
          return Tx(Bx, {
            x: Ex,
            y: Hx,
            width: Kx,
            height: rx,
            top: Hx,
            right: Ex + Kx,
            bottom: rx + Hx,
            left: Ex
          }), Bx
        }(Ex);
        Tx(this, {
          target: xx,
          contentRect: Hx
        })
      },
      ax = function() {
        function xx(xx, Ex, Hx) {
          if (this.activeObservations_ = [], this.observations_ = new Kx, "function" !== typeof xx) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = xx, this.controller_ = Ex, this.callbackCtx_ = Hx
        }
        return xx.prototype.observe = function(xx) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(xx instanceof px(xx).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var Ex = this.observations_;
            Ex.has(xx) || (Ex.set(xx, new Gx(xx)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, xx.prototype.unobserve = function(xx) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(xx instanceof px(xx).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var Ex = this.observations_;
            Ex.has(xx) && (Ex.delete(xx), Ex.size || this.controller_.removeObserver(this))
          }
        }, xx.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, xx.prototype.gatherActive = function() {
          var xx = this;
          this.clearActive(), this.observations_.forEach((function(Ex) {
            Ex.isActive() && xx.activeObservations_.push(Ex)
          }))
        }, xx.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var xx = this.callbackCtx_,
              Ex = this.activeObservations_.map((function(xx) {
                return new ux(xx.target, xx.broadcastRect())
              }));
            this.callback_.call(xx, Ex, xx), this.clearActive()
          }
        }, xx.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, xx.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, xx
      }(),
      Rx = "undefined" !== typeof WeakMap ? new WeakMap : new Kx,
      tx = function xx(Ex) {
        if (!(this instanceof xx)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var Hx = cx.getInstance(),
          Kx = new ax(Ex, Hx, this);
        Rx.set(this, Kx)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(xx) {
      tx.prototype[xx] = function() {
        var Ex;
        return (Ex = Rx.get(this))[xx].apply(Ex, arguments)
      }
    }));
    const Ax = "undefined" !== typeof vx.ResizeObserver ? vx.ResizeObserver : tx
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);