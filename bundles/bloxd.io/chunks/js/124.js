export const id = 124;
export const ids = [124];
export const modules = {
  6203: (xx, Hx, Ox) => {
    function rx(xx) {
      return rx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, rx(xx)
    }
    Object.defineProperty(Hx, "__esModule", {
      value: !0
    }), Hx.default = void 0;
    var Kx = ox(Ox(1271)),
      hx = function(xx, Hx) {
        if (!Hx && xx && xx.__esModule) return xx;
        if (null === xx || "object" !== rx(xx) && "function" !== typeof xx) return {
          default: xx
        };
        var Ox = Dx(Hx);
        if (Ox && Ox.has(xx)) return Ox.get(xx);
        var Kx = {},
          hx = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var cx in xx)
          if ("default" !== cx && Object.prototype.hasOwnProperty.call(xx, cx)) {
            var Jx = hx ? Object.getOwnPropertyDescriptor(xx, cx) : null;
            Jx && (Jx.get || Jx.set) ? Object.defineProperty(Kx, cx, Jx) : Kx[cx] = xx[cx]
          } Kx.default = xx, Ox && Ox.set(xx, Kx);
        return Kx
      }(Ox(64)),
      cx = ox(Ox(6157)),
      Jx = ox(Ox(6210)),
      tx = Ox(6215),
      Sx = Ox(1484);

    function Dx(xx) {
      if ("function" !== typeof WeakMap) return null;
      var Hx = new WeakMap,
        Ox = new WeakMap;
      return (Dx = function(xx) {
        return xx ? Ox : Hx
      })(xx)
    }

    function ox(xx) {
      return xx && xx.__esModule ? xx : {
        default: xx
      }
    }

    function ix(xx, Hx) {
      var Ox = "undefined" !== typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
      if (!Ox) {
        if (Array.isArray(xx) || (Ox = function(xx, Hx) {
            if (!xx) return;
            if ("string" === typeof xx) return Xx(xx, Hx);
            var Ox = Object.prototype.toString.call(xx).slice(8, -1);
            "Object" === Ox && xx.constructor && (Ox = xx.constructor.name);
            if ("Map" === Ox || "Set" === Ox) return Array.from(xx);
            if ("Arguments" === Ox || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ox)) return Xx(xx, Hx)
          }(xx)) || Hx && xx && "number" === typeof xx.length) {
          Ox && (xx = Ox);
          var rx = 0,
            Kx = function() {};
          return {
            s: Kx,
            n: function() {
              return rx >= xx.length ? {
                done: !0
              } : {
                done: !1,
                value: xx[rx++]
              }
            },
            e: function(xx) {
              throw xx
            },
            f: Kx
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var hx, cx = !0,
        Jx = !1;
      return {
        s: function() {
          Ox = Ox.call(xx)
        },
        n: function() {
          var xx = Ox.next();
          return cx = xx.done, xx
        },
        e: function(xx) {
          Jx = !0, hx = xx
        },
        f: function() {
          try {
            cx || null == Ox.return || Ox.return()
          } finally {
            if (Jx) throw hx
          }
        }
      }
    }

    function Xx(xx, Hx) {
      (null == Hx || Hx > xx.length) && (Hx = xx.length);
      for (var Ox = 0, rx = new Array(Hx); Ox < Hx; Ox++) rx[Ox] = xx[Ox];
      return rx
    }

    function Ix(xx, Hx) {
      for (var Ox = 0; Ox < Hx.length; Ox++) {
        var rx = Hx[Ox];
        rx.enumerable = rx.enumerable || !1, rx.configurable = !0, "value" in rx && (rx.writable = !0), Object.defineProperty(xx, rx.key, rx)
      }
    }

    function jx(xx, Hx) {
      return jx = Object.setPrototypeOf || function(xx, Hx) {
        return xx.__proto__ = Hx, xx
      }, jx(xx, Hx)
    }

    function Nx(xx) {
      var Hx = function() {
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
        var Ox, Kx = fx(xx);
        if (Hx) {
          var hx = fx(this).constructor;
          Ox = Reflect.construct(Kx, arguments, hx)
        } else Ox = Kx.apply(this, arguments);
        return function(xx, Hx) {
          if (Hx && ("object" === rx(Hx) || "function" === typeof Hx)) return Hx;
          if (void 0 !== Hx) throw new TypeError("Derived constructors may only return object or undefined");
          return Ax(xx)
        }(this, Ox)
      }
    }

    function Ax(xx) {
      if (void 0 === xx) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return xx
    }

    function fx(xx) {
      return fx = Object.setPrototypeOf ? Object.getPrototypeOf : function(xx) {
        return xx.__proto__ || Object.getPrototypeOf(xx)
      }, fx(xx)
    }

    function Tx(xx, Hx, Ox) {
      return Hx in xx ? Object.defineProperty(xx, Hx, {
        value: Ox,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Hx] = Ox, xx
    }
    var ax = {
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
      Px = function(xx) {
        ! function(xx, Hx) {
          if ("function" !== typeof Hx && null !== Hx) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(xx, "prototype", {
            value: Object.create(Hx && Hx.prototype, {
              constructor: {
                value: xx,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), Hx && jx(xx, Hx)
        }(cx, xx);
        var Hx, Ox, rx, hx = Nx(cx);

        function cx(xx, Hx) {
          var Ox;
          return function(xx, Hx) {
            if (!(xx instanceof Hx)) throw new TypeError("Cannot call a class as a function")
          }(this, cx), Tx(Ax(Ox = hx.call(this, xx, Hx)), "handleFormat", (function(xx) {
            var Hx = Ox.props.format;
            return Hx ? Hx(xx) : xx
          })), Tx(Ax(Ox), "handleUpdate", (function() {
            if (Ox.slider) {
              var xx = Ox.props.orientation,
                Hx = (0, tx.capitalize)(ax.orientation[xx].dimension),
                rx = Ox.slider["offset".concat(Hx)],
                Kx = Ox.handle["offset".concat(Hx)];
              Ox.setState({
                limit: rx - Kx,
                grab: Kx / 2
              })
            }
          })), Tx(Ax(Ox), "handleStart", (function(xx) {
            var Hx = Ox.props.onChangeStart;
            document.addEventListener("mousemove", Ox.handleDrag), document.addEventListener("mouseup", Ox.handleEnd), Ox.setState({
              active: !0
            }, (function() {
              Hx && Hx(xx)
            }))
          })), Tx(Ax(Ox), "handleDrag", (function(xx) {
            xx.stopPropagation();
            var Hx = Ox.props.onChange,
              rx = xx.target,
              Kx = rx.className,
              hx = rx.classList,
              cx = rx.dataset;
            if (Hx && "rangeslider__labels" !== Kx) {
              var Jx = Ox.position(xx);
              hx && hx.contains("rangeslider__label-item") && cx.value && (Jx = parseFloat(cx.value)), Hx && Hx(Jx, xx)
            }
          })), Tx(Ax(Ox), "handleEnd", (function(xx) {
            var Hx = Ox.props.onChangeComplete;
            Ox.setState({
              active: !1
            }, (function() {
              Hx && Hx(xx)
            })), document.removeEventListener("mousemove", Ox.handleDrag), document.removeEventListener("mouseup", Ox.handleEnd)
          })), Tx(Ax(Ox), "handleKeyDown", (function(xx) {
            xx.preventDefault();
            var Hx, rx = xx.keyCode,
              Kx = Ox.props,
              hx = Kx.value,
              cx = Kx.min,
              Jx = Kx.max,
              tx = Kx.step,
              Sx = Kx.onChange;
            switch (rx) {
              case 38:
              case 39:
                Hx = hx + tx > Jx ? Jx : hx + tx, Sx && Sx(Hx, xx);
                break;
              case 37:
              case 40:
                Hx = hx - tx < cx ? cx : hx - tx, Sx && Sx(Hx, xx)
            }
          })), Tx(Ax(Ox), "getPositionFromValue", (function(xx) {
            var Hx = Ox.state.limit,
              rx = Ox.props,
              Kx = rx.min,
              hx = (xx - Kx) / (rx.max - Kx);
            return Math.round(hx * Hx)
          })), Tx(Ax(Ox), "getValueFromPosition", (function(xx) {
            var Hx = Ox.state.limit,
              rx = Ox.props,
              Kx = rx.orientation,
              hx = rx.min,
              cx = rx.max,
              Jx = rx.step,
              Sx = (0, tx.clamp)(xx, 0, Hx) / (Hx || 1),
              Dx = Jx * Math.round(Sx * (cx - hx) / Jx),
              ox = "horizontal" === Kx ? Dx + hx : cx - Dx;
            return (0, tx.clamp)(ox, hx, cx)
          })), Tx(Ax(Ox), "position", (function(xx) {
            var Hx = Ox.state.grab,
              rx = Ox.props,
              Kx = rx.orientation,
              hx = rx.reverse,
              cx = Ox.slider,
              Jx = ax.orientation[Kx].coordinate,
              Sx = hx ? ax.orientation[Kx].reverseDirection : ax.orientation[Kx].direction,
              Dx = "client".concat((0, tx.capitalize)(Jx)),
              ox = xx.touches ? xx.touches[0][Dx] : xx[Dx],
              ix = cx.getBoundingClientRect()[Sx],
              Xx = hx ? ix - ox - Hx : ox - ix - Hx;
            return Ox.getValueFromPosition(Xx)
          })), Tx(Ax(Ox), "coordinates", (function(xx) {
            var Hx = Ox.state,
              rx = Hx.limit,
              Kx = Hx.grab,
              hx = Ox.props.orientation,
              cx = Ox.getValueFromPosition(xx),
              Jx = Ox.getPositionFromValue(cx),
              tx = "horizontal" === hx ? Jx + Kx : Jx;
            return {
              fill: "horizontal" === hx ? tx : rx - tx,
              handle: tx,
              label: tx
            }
          })), Tx(Ax(Ox), "renderLabels", (function(xx) {
            return (0, Sx.jsx)("ul", {
              ref: function(xx) {
                Ox.labels = xx
              },
              className: (0, Kx.default)("rangeslider__labels"),
              children: xx
            })
          })), Ox.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, Ox
        }
        return Hx = cx, (Ox = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new Jx.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var xx = this,
              Hx = this.props,
              Ox = Hx.value,
              rx = Hx.orientation,
              hx = Hx.className,
              cx = Hx.tooltip,
              Jx = Hx.reverse,
              tx = Hx.labels,
              Dx = Hx.min,
              ox = Hx.max,
              Xx = Hx.handleLabel,
              Ix = this.state.active,
              jx = ax.orientation[rx].dimension,
              Nx = Jx ? ax.orientation[rx].reverseDirection : ax.orientation[rx].direction,
              Ax = this.getPositionFromValue(Ox),
              fx = this.coordinates(Ax),
              Px = Tx({}, jx, "".concat(fx.fill, "px")),
              zx = Tx({}, Nx, "".concat(fx.handle, "px")),
              Wx = cx && Ix,
              Yx = [],
              Fx = Object.keys(tx);
            if (Fx.length > 0) {
              var ux, dx = ix(Fx = Fx.sort((function(xx, Hx) {
                return Jx ? xx - Hx : Hx - xx
              })));
              try {
                for (dx.s(); !(ux = dx.n()).done;) {
                  var Gx = ux.value,
                    bx = this.getPositionFromValue(Gx),
                    Mx = this.coordinates(bx),
                    Qx = Tx({}, Nx, "".concat(Mx.label, "px"));
                  Yx.push((0, Sx.jsx)("li", {
                    className: (0, Kx.default)("rangeslider__label-item"),
                    "data-value": Gx,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: Qx,
                    children: this.props.labels[Gx]
                  }, Gx))
                }
              } catch (mx) {
                dx.e(mx)
              } finally {
                dx.f()
              }
            }
            return (0, Sx.jsxs)("div", {
              ref: function(Hx) {
                xx.slider = Hx
              },
              className: (0, Kx.default)("rangeslider", "rangeslider-".concat(rx), {
                "rangeslider-reverse": Jx
              }, hx),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": Dx,
              "aria-valuemax": ox,
              "aria-valuenow": Ox,
              "aria-orientation": rx,
              children: [(0, Sx.jsx)("div", {
                className: "rangeslider__fill",
                style: Px
              }), (0, Sx.jsxs)("div", {
                ref: function(Hx) {
                  xx.handle = Hx
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: zx,
                tabIndex: 0,
                children: [Wx && (0, Sx.jsx)("div", {
                  ref: function(Hx) {
                    xx.tooltip = Hx
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, Sx.jsx)("span", {
                    children: this.handleFormat(Ox)
                  })
                }), (0, Sx.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: Xx
                })]
              }), tx && this.renderLabels(Yx)]
            })
          }
        }]) && Ix(Hx.prototype, Ox), rx && Ix(Hx, rx), Object.defineProperty(Hx, "prototype", {
          writable: !1
        }), cx
      }(hx.Component);
    Tx(Px, "propTypes", {
      min: cx.default.number,
      max: cx.default.number,
      step: cx.default.number,
      value: cx.default.number,
      orientation: cx.default.string,
      tooltip: cx.default.bool,
      reverse: cx.default.bool,
      labels: cx.default.object,
      handleLabel: cx.default.string,
      format: cx.default.func,
      onChangeStart: cx.default.func,
      onChange: cx.default.func,
      onChangeComplete: cx.default.func
    }), Tx(Px, "defaultProps", {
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
    var zx = Px;
    Hx.default = zx
  },
  6198: (xx, Hx, Ox) => {
    var rx;
    Hx.d = void 0;
    var Kx = ((rx = Ox(6203)) && rx.__esModule ? rx : {
      default: rx
    }).default;
    Hx.d = Kx
  },
  6215: (xx, Hx) => {
    Object.defineProperty(Hx, "__esModule", {
      value: !0
    }), Hx.capitalize = function(xx) {
      return xx.charAt(0).toUpperCase() + xx.substr(1)
    }, Hx.clamp = function(xx, Hx, Ox) {
      return Math.min(Math.max(xx, Hx), Ox)
    }
  },
  6162: (xx, Hx, Ox) => {
    var rx = Ox(6171);

    function Kx() {}

    function hx() {}
    hx.resetWarningCache = Kx, xx.exports = function() {
      function xx(xx, Hx, Ox, Kx, hx, cx) {
        if (cx !== rx) {
          var Jx = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Jx.name = "Invariant Violation", Jx
        }
      }

      function Hx() {
        return xx
      }
      xx.isRequired = xx;
      var Ox = {
        array: xx,
        bigint: xx,
        bool: xx,
        func: xx,
        number: xx,
        object: xx,
        string: xx,
        symbol: xx,
        any: xx,
        arrayOf: Hx,
        element: xx,
        elementType: xx,
        instanceOf: Hx,
        node: xx,
        objectOf: Hx,
        oneOf: Hx,
        oneOfType: Hx,
        shape: Hx,
        exact: Hx,
        checkPropTypes: hx,
        resetWarningCache: Kx
      };
      return Ox.PropTypes = Ox, Ox
    }
  },
  6157: (xx, Hx, Ox) => {
    xx.exports = Ox(6162)()
  },
  6171: xx => {
    xx.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  6210: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => Yx
    });
    var rx = function() {
        if ("undefined" !== typeof Map) return Map;

        function xx(xx, Hx) {
          var Ox = -1;
          return xx.some((function(xx, rx) {
            return xx[0] === Hx && (Ox = rx, !0)
          })), Ox
        }
        return function() {
          function Hx() {
            this.__entries__ = []
          }
          return Object.defineProperty(Hx.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), Hx.prototype.get = function(Hx) {
            var Ox = xx(this.__entries__, Hx),
              rx = this.__entries__[Ox];
            return rx && rx[1]
          }, Hx.prototype.set = function(Hx, Ox) {
            var rx = xx(this.__entries__, Hx);
            ~rx ? this.__entries__[rx][1] = Ox : this.__entries__.push([Hx, Ox])
          }, Hx.prototype.delete = function(Hx) {
            var Ox = this.__entries__,
              rx = xx(Ox, Hx);
            ~rx && Ox.splice(rx, 1)
          }, Hx.prototype.has = function(Hx) {
            return !!~xx(this.__entries__, Hx)
          }, Hx.prototype.clear = function() {
            this.__entries__.splice(0)
          }, Hx.prototype.forEach = function(xx, Hx) {
            void 0 === Hx && (Hx = null);
            for (var Ox = 0, rx = this.__entries__; Ox < rx.length; Ox++) {
              var Kx = rx[Ox];
              xx.call(Hx, Kx[1], Kx[0])
            }
          }, Hx
        }()
      }(),
      Kx = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      hx = "undefined" !== typeof Ox.g && Ox.g.Math === Math ? Ox.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      cx = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(hx) : function(xx) {
        return setTimeout((function() {
          return xx(Date.now())
        }), 1e3 / 60)
      };
    var Jx = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      tx = "undefined" !== typeof MutationObserver,
      Sx = function() {
        function xx() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(xx, Hx) {
            var Ox = !1,
              rx = !1,
              Kx = 0;

            function hx() {
              Ox && (Ox = !1, xx()), rx && tx()
            }

            function Jx() {
              cx(hx)
            }

            function tx() {
              var xx = Date.now();
              if (Ox) {
                if (xx - Kx < 2) return;
                rx = !0
              } else Ox = !0, rx = !1, setTimeout(Jx, Hx);
              Kx = xx
            }
            return tx
          }(this.refresh.bind(this), 20)
        }
        return xx.prototype.addObserver = function(xx) {
          ~this.observers_.indexOf(xx) || this.observers_.push(xx), this.connected_ || this.connect_()
        }, xx.prototype.removeObserver = function(xx) {
          var Hx = this.observers_,
            Ox = Hx.indexOf(xx);
          ~Ox && Hx.splice(Ox, 1), !Hx.length && this.connected_ && this.disconnect_()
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
          Kx && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), tx ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, xx.prototype.disconnect_ = function() {
          Kx && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, xx.prototype.onTransitionEnd_ = function(xx) {
          var Hx = xx.propertyName,
            Ox = void 0 === Hx ? "" : Hx;
          Jx.some((function(xx) {
            return !!~Ox.indexOf(xx)
          })) && this.refresh()
        }, xx.getInstance = function() {
          return this.instance_ || (this.instance_ = new xx), this.instance_
        }, xx.instance_ = null, xx
      }(),
      Dx = function(xx, Hx) {
        for (var Ox = 0, rx = Object.keys(Hx); Ox < rx.length; Ox++) {
          var Kx = rx[Ox];
          Object.defineProperty(xx, Kx, {
            value: Hx[Kx],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return xx
      },
      ox = function(xx) {
        return xx && xx.ownerDocument && xx.ownerDocument.defaultView || hx
      },
      ix = fx(0, 0, 0, 0);

    function Xx(xx) {
      return parseFloat(xx) || 0
    }

    function Ix(xx) {
      for (var Hx = [], Ox = 1; Ox < arguments.length; Ox++) Hx[Ox - 1] = arguments[Ox];
      return Hx.reduce((function(Hx, Ox) {
        return Hx + Xx(xx["border-" + Ox + "-width"])
      }), 0)
    }

    function jx(xx) {
      var Hx = xx.clientWidth,
        Ox = xx.clientHeight;
      if (!Hx && !Ox) return ix;
      var rx = ox(xx).getComputedStyle(xx),
        Kx = function(xx) {
          for (var Hx = {}, Ox = 0, rx = ["top", "right", "bottom", "left"]; Ox < rx.length; Ox++) {
            var Kx = rx[Ox],
              hx = xx["padding-" + Kx];
            Hx[Kx] = Xx(hx)
          }
          return Hx
        }(rx),
        hx = Kx.left + Kx.right,
        cx = Kx.top + Kx.bottom,
        Jx = Xx(rx.width),
        tx = Xx(rx.height);
      if ("border-box" === rx.boxSizing && (Math.round(Jx + hx) !== Hx && (Jx -= Ix(rx, "left", "right") + hx), Math.round(tx + cx) !== Ox && (tx -= Ix(rx, "top", "bottom") + cx)), ! function(xx) {
          return xx === ox(xx).document.documentElement
        }(xx)) {
        var Sx = Math.round(Jx + hx) - Hx,
          Dx = Math.round(tx + cx) - Ox;
        1 !== Math.abs(Sx) && (Jx -= Sx), 1 !== Math.abs(Dx) && (tx -= Dx)
      }
      return fx(Kx.left, Kx.top, Jx, tx)
    }
    var Nx = "undefined" !== typeof SVGGraphicsElement ? function(xx) {
      return xx instanceof ox(xx).SVGGraphicsElement
    } : function(xx) {
      return xx instanceof ox(xx).SVGElement && "function" === typeof xx.getBBox
    };

    function Ax(xx) {
      return Kx ? Nx(xx) ? function(xx) {
        var Hx = xx.getBBox();
        return fx(0, 0, Hx.width, Hx.height)
      }(xx) : jx(xx) : ix
    }

    function fx(xx, Hx, Ox, rx) {
      return {
        x: xx,
        y: Hx,
        width: Ox,
        height: rx
      }
    }
    var Tx = function() {
        function xx(xx) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = fx(0, 0, 0, 0), this.target = xx
        }
        return xx.prototype.isActive = function() {
          var xx = Ax(this.target);
          return this.contentRect_ = xx, xx.width !== this.broadcastWidth || xx.height !== this.broadcastHeight
        }, xx.prototype.broadcastRect = function() {
          var xx = this.contentRect_;
          return this.broadcastWidth = xx.width, this.broadcastHeight = xx.height, xx
        }, xx
      }(),
      ax = function(xx, Hx) {
        var Ox = function(xx) {
          var Hx = xx.x,
            Ox = xx.y,
            rx = xx.width,
            Kx = xx.height,
            hx = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            cx = Object.create(hx.prototype);
          return Dx(cx, {
            x: Hx,
            y: Ox,
            width: rx,
            height: Kx,
            top: Ox,
            right: Hx + rx,
            bottom: Kx + Ox,
            left: Hx
          }), cx
        }(Hx);
        Dx(this, {
          target: xx,
          contentRect: Ox
        })
      },
      Px = function() {
        function xx(xx, Hx, Ox) {
          if (this.activeObservations_ = [], this.observations_ = new rx, "function" !== typeof xx) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = xx, this.controller_ = Hx, this.callbackCtx_ = Ox
        }
        return xx.prototype.observe = function(xx) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(xx instanceof ox(xx).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var Hx = this.observations_;
            Hx.has(xx) || (Hx.set(xx, new Tx(xx)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, xx.prototype.unobserve = function(xx) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(xx instanceof ox(xx).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var Hx = this.observations_;
            Hx.has(xx) && (Hx.delete(xx), Hx.size || this.controller_.removeObserver(this))
          }
        }, xx.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, xx.prototype.gatherActive = function() {
          var xx = this;
          this.clearActive(), this.observations_.forEach((function(Hx) {
            Hx.isActive() && xx.activeObservations_.push(Hx)
          }))
        }, xx.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var xx = this.callbackCtx_,
              Hx = this.activeObservations_.map((function(xx) {
                return new ax(xx.target, xx.broadcastRect())
              }));
            this.callback_.call(xx, Hx, xx), this.clearActive()
          }
        }, xx.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, xx.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, xx
      }(),
      zx = "undefined" !== typeof WeakMap ? new WeakMap : new rx,
      Wx = function xx(Hx) {
        if (!(this instanceof xx)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var Ox = Sx.getInstance(),
          rx = new Px(Hx, Ox, this);
        zx.set(this, rx)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(xx) {
      Wx.prototype[xx] = function() {
        var Hx;
        return (Hx = zx.get(this))[xx].apply(Hx, arguments)
      }
    }));
    const Yx = "undefined" !== typeof hx.ResizeObserver ? hx.ResizeObserver : Wx
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);