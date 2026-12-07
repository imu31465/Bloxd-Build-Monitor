export const id = 135;
export const ids = [135];
export const modules = {
  7050: (xx, px, gx) => {
    function Zx(xx) {
      return Zx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, Zx(xx)
    }
    Object.defineProperty(px, "__esModule", {
      value: !0
    }), px.default = void 0;
    var Px = sx(gx(1352)),
      Ux = function(xx, px) {
        if (!px && xx && xx.__esModule) return xx;
        if (null === xx || "object" !== Zx(xx) && "function" !== typeof xx) return {
          default: xx
        };
        var gx = kx(px);
        if (gx && gx.has(xx)) return gx.get(xx);
        var Px = {},
          Ux = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var bx in xx)
          if ("default" !== bx && Object.prototype.hasOwnProperty.call(xx, bx)) {
            var Fx = Ux ? Object.getOwnPropertyDescriptor(xx, bx) : null;
            Fx && (Fx.get || Fx.set) ? Object.defineProperty(Px, bx, Fx) : Px[bx] = xx[bx]
          } Px.default = xx, gx && gx.set(xx, Px);
        return Px
      }(gx(74)),
      bx = sx(gx(7019)),
      Fx = sx(gx(7059)),
      fx = gx(7064),
      zx = gx(1526);

    function kx(xx) {
      if ("function" !== typeof WeakMap) return null;
      var px = new WeakMap,
        gx = new WeakMap;
      return (kx = function(xx) {
        return xx ? gx : px
      })(xx)
    }

    function sx(xx) {
      return xx && xx.__esModule ? xx : {
        default: xx
      }
    }

    function ax(xx, px) {
      var gx = "undefined" !== typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
      if (!gx) {
        if (Array.isArray(xx) || (gx = function(xx, px) {
            if (!xx) return;
            if ("string" === typeof xx) return wx(xx, px);
            var gx = Object.prototype.toString.call(xx).slice(8, -1);
            "Object" === gx && xx.constructor && (gx = xx.constructor.name);
            if ("Map" === gx || "Set" === gx) return Array.from(xx);
            if ("Arguments" === gx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gx)) return wx(xx, px)
          }(xx)) || px && xx && "number" === typeof xx.length) {
          gx && (xx = gx);
          var Zx = 0,
            Px = function() {};
          return {
            s: Px,
            n: function() {
              return Zx >= xx.length ? {
                done: !0
              } : {
                done: !1,
                value: xx[Zx++]
              }
            },
            e: function(xx) {
              throw xx
            },
            f: Px
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Ux, bx = !0,
        Fx = !1;
      return {
        s: function() {
          gx = gx.call(xx)
        },
        n: function() {
          var xx = gx.next();
          return bx = xx.done, xx
        },
        e: function(xx) {
          Fx = !0, Ux = xx
        },
        f: function() {
          try {
            bx || null == gx.return || gx.return()
          } finally {
            if (Fx) throw Ux
          }
        }
      }
    }

    function wx(xx, px) {
      (null == px || px > xx.length) && (px = xx.length);
      for (var gx = 0, Zx = new Array(px); gx < px; gx++) Zx[gx] = xx[gx];
      return Zx
    }

    function Nx(xx, px) {
      for (var gx = 0; gx < px.length; gx++) {
        var Zx = px[gx];
        Zx.enumerable = Zx.enumerable || !1, Zx.configurable = !0, "value" in Zx && (Zx.writable = !0), Object.defineProperty(xx, Zx.key, Zx)
      }
    }

    function lx(xx, px) {
      return lx = Object.setPrototypeOf || function(xx, px) {
        return xx.__proto__ = px, xx
      }, lx(xx, px)
    }

    function Ix(xx) {
      var px = function() {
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
        var gx, Px = vx(xx);
        if (px) {
          var Ux = vx(this).constructor;
          gx = Reflect.construct(Px, arguments, Ux)
        } else gx = Px.apply(this, arguments);
        return function(xx, px) {
          if (px && ("object" === Zx(px) || "function" === typeof px)) return px;
          if (void 0 !== px) throw new TypeError("Derived constructors may only return object or undefined");
          return cx(xx)
        }(this, gx)
      }
    }

    function cx(xx) {
      if (void 0 === xx) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return xx
    }

    function vx(xx) {
      return vx = Object.setPrototypeOf ? Object.getPrototypeOf : function(xx) {
        return xx.__proto__ || Object.getPrototypeOf(xx)
      }, vx(xx)
    }

    function dx(xx, px, gx) {
      return px in xx ? Object.defineProperty(xx, px, {
        value: gx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[px] = gx, xx
    }
    var Yx = {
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
      qx = function(xx) {
        ! function(xx, px) {
          if ("function" !== typeof px && null !== px) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(xx, "prototype", {
            value: Object.create(px && px.prototype, {
              constructor: {
                value: xx,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), px && lx(xx, px)
        }(bx, xx);
        var px, gx, Zx, Ux = Ix(bx);

        function bx(xx, px) {
          var gx;
          return function(xx, px) {
            if (!(xx instanceof px)) throw new TypeError("Cannot call a class as a function")
          }(this, bx), dx(cx(gx = Ux.call(this, xx, px)), "handleFormat", (function(xx) {
            var px = gx.props.format;
            return px ? px(xx) : xx
          })), dx(cx(gx), "handleUpdate", (function() {
            if (gx.slider) {
              var xx = gx.props.orientation,
                px = (0, fx.capitalize)(Yx.orientation[xx].dimension),
                Zx = gx.slider["offset".concat(px)],
                Px = gx.handle["offset".concat(px)];
              gx.setState({
                limit: Zx - Px,
                grab: Px / 2
              })
            }
          })), dx(cx(gx), "handleStart", (function(xx) {
            var px = gx.props.onChangeStart;
            document.addEventListener("mousemove", gx.handleDrag), document.addEventListener("mouseup", gx.handleEnd), gx.setState({
              active: !0
            }, (function() {
              px && px(xx)
            }))
          })), dx(cx(gx), "handleDrag", (function(xx) {
            xx.stopPropagation();
            var px = gx.props.onChange,
              Zx = xx.target,
              Px = Zx.className,
              Ux = Zx.classList,
              bx = Zx.dataset;
            if (px && "rangeslider__labels" !== Px) {
              var Fx = gx.position(xx);
              Ux && Ux.contains("rangeslider__label-item") && bx.value && (Fx = parseFloat(bx.value)), px && px(Fx, xx)
            }
          })), dx(cx(gx), "handleEnd", (function(xx) {
            var px = gx.props.onChangeComplete;
            gx.setState({
              active: !1
            }, (function() {
              px && px(xx)
            })), document.removeEventListener("mousemove", gx.handleDrag), document.removeEventListener("mouseup", gx.handleEnd)
          })), dx(cx(gx), "handleKeyDown", (function(xx) {
            xx.preventDefault();
            var px, Zx = xx.keyCode,
              Px = gx.props,
              Ux = Px.value,
              bx = Px.min,
              Fx = Px.max,
              fx = Px.step,
              zx = Px.onChange;
            switch (Zx) {
              case 38:
              case 39:
                px = Ux + fx > Fx ? Fx : Ux + fx, zx && zx(px, xx);
                break;
              case 37:
              case 40:
                px = Ux - fx < bx ? bx : Ux - fx, zx && zx(px, xx)
            }
          })), dx(cx(gx), "getPositionFromValue", (function(xx) {
            var px = gx.state.limit,
              Zx = gx.props,
              Px = Zx.min,
              Ux = (xx - Px) / (Zx.max - Px);
            return Math.round(Ux * px)
          })), dx(cx(gx), "getValueFromPosition", (function(xx) {
            var px = gx.state.limit,
              Zx = gx.props,
              Px = Zx.orientation,
              Ux = Zx.min,
              bx = Zx.max,
              Fx = Zx.step,
              zx = (0, fx.clamp)(xx, 0, px) / (px || 1),
              kx = Fx * Math.round(zx * (bx - Ux) / Fx),
              sx = "horizontal" === Px ? kx + Ux : bx - kx;
            return (0, fx.clamp)(sx, Ux, bx)
          })), dx(cx(gx), "position", (function(xx) {
            var px = gx.state.grab,
              Zx = gx.props,
              Px = Zx.orientation,
              Ux = Zx.reverse,
              bx = gx.slider,
              Fx = Yx.orientation[Px].coordinate,
              zx = Ux ? Yx.orientation[Px].reverseDirection : Yx.orientation[Px].direction,
              kx = "client".concat((0, fx.capitalize)(Fx)),
              sx = xx.touches ? xx.touches[0][kx] : xx[kx],
              ax = bx.getBoundingClientRect()[zx],
              wx = Ux ? ax - sx - px : sx - ax - px;
            return gx.getValueFromPosition(wx)
          })), dx(cx(gx), "coordinates", (function(xx) {
            var px = gx.state,
              Zx = px.limit,
              Px = px.grab,
              Ux = gx.props.orientation,
              bx = gx.getValueFromPosition(xx),
              Fx = gx.getPositionFromValue(bx),
              fx = "horizontal" === Ux ? Fx + Px : Fx;
            return {
              fill: "horizontal" === Ux ? fx : Zx - fx,
              handle: fx,
              label: fx
            }
          })), dx(cx(gx), "renderLabels", (function(xx) {
            return (0, zx.jsx)("ul", {
              ref: function(xx) {
                gx.labels = xx
              },
              className: (0, Px.default)("rangeslider__labels"),
              children: xx
            })
          })), gx.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, gx
        }
        return px = bx, (gx = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new Fx.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var xx = this,
              px = this.props,
              gx = px.value,
              Zx = px.orientation,
              Ux = px.className,
              bx = px.tooltip,
              Fx = px.reverse,
              fx = px.labels,
              kx = px.min,
              sx = px.max,
              wx = px.handleLabel,
              Nx = this.state.active,
              lx = Yx.orientation[Zx].dimension,
              Ix = Fx ? Yx.orientation[Zx].reverseDirection : Yx.orientation[Zx].direction,
              cx = this.getPositionFromValue(gx),
              vx = this.coordinates(cx),
              qx = dx({}, lx, "".concat(vx.fill, "px")),
              hx = dx({}, Ix, "".concat(vx.handle, "px")),
              nx = bx && Nx,
              ox = [],
              Lx = Object.keys(fx);
            if (Lx.length > 0) {
              var Tx, Cx = ax(Lx = Lx.sort((function(xx, px) {
                return Fx ? xx - px : px - xx
              })));
              try {
                for (Cx.s(); !(Tx = Cx.n()).done;) {
                  var Hx = Tx.value,
                    Bx = this.getPositionFromValue(Hx),
                    ex = this.coordinates(Bx),
                    Xx = dx({}, Ix, "".concat(ex.label, "px"));
                  ox.push((0, zx.jsx)("li", {
                    className: (0, Px.default)("rangeslider__label-item"),
                    "data-value": Hx,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: Xx,
                    children: this.props.labels[Hx]
                  }, Hx))
                }
              } catch (yx) {
                Cx.e(yx)
              } finally {
                Cx.f()
              }
            }
            return (0, zx.jsxs)("div", {
              ref: function(px) {
                xx.slider = px
              },
              className: (0, Px.default)("rangeslider", "rangeslider-".concat(Zx), {
                "rangeslider-reverse": Fx
              }, Ux),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": kx,
              "aria-valuemax": sx,
              "aria-valuenow": gx,
              "aria-orientation": Zx,
              children: [(0, zx.jsx)("div", {
                className: "rangeslider__fill",
                style: qx
              }), (0, zx.jsxs)("div", {
                ref: function(px) {
                  xx.handle = px
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: hx,
                tabIndex: 0,
                children: [nx && (0, zx.jsx)("div", {
                  ref: function(px) {
                    xx.tooltip = px
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, zx.jsx)("span", {
                    children: this.handleFormat(gx)
                  })
                }), (0, zx.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: wx
                })]
              }), fx && this.renderLabels(ox)]
            })
          }
        }]) && Nx(px.prototype, gx), Zx && Nx(px, Zx), Object.defineProperty(px, "prototype", {
          writable: !1
        }), bx
      }(Ux.Component);
    dx(qx, "propTypes", {
      min: bx.default.number,
      max: bx.default.number,
      step: bx.default.number,
      value: bx.default.number,
      orientation: bx.default.string,
      tooltip: bx.default.bool,
      reverse: bx.default.bool,
      labels: bx.default.object,
      handleLabel: bx.default.string,
      format: bx.default.func,
      onChangeStart: bx.default.func,
      onChange: bx.default.func,
      onChangeComplete: bx.default.func
    }), dx(qx, "defaultProps", {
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
    var hx = qx;
    px.default = hx
  },
  7048: (xx, px, gx) => {
    var Zx;
    px.d = void 0;
    var Px = ((Zx = gx(7050)) && Zx.__esModule ? Zx : {
      default: Zx
    }).default;
    px.d = Px
  },
  7064: (xx, px) => {
    Object.defineProperty(px, "__esModule", {
      value: !0
    }), px.capitalize = function(xx) {
      return xx.charAt(0).toUpperCase() + xx.substr(1)
    }, px.clamp = function(xx, px, gx) {
      return Math.min(Math.max(xx, px), gx)
    }
  },
  7025: (xx, px, gx) => {
    var Zx = gx(7027);

    function Px() {}

    function Ux() {}
    Ux.resetWarningCache = Px, xx.exports = function() {
      function xx(xx, px, gx, Px, Ux, bx) {
        if (bx !== Zx) {
          var Fx = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Fx.name = "Invariant Violation", Fx
        }
      }

      function px() {
        return xx
      }
      xx.isRequired = xx;
      var gx = {
        array: xx,
        bigint: xx,
        bool: xx,
        func: xx,
        number: xx,
        object: xx,
        string: xx,
        symbol: xx,
        any: xx,
        arrayOf: px,
        element: xx,
        elementType: xx,
        instanceOf: px,
        node: xx,
        objectOf: px,
        oneOf: px,
        oneOfType: px,
        shape: px,
        exact: px,
        checkPropTypes: Ux,
        resetWarningCache: Px
      };
      return gx.PropTypes = gx, gx
    }
  },
  7019: (xx, px, gx) => {
    xx.exports = gx(7025)()
  },
  7027: xx => {
    xx.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  7059: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => ox
    });
    var Zx = function() {
        if ("undefined" !== typeof Map) return Map;

        function xx(xx, px) {
          var gx = -1;
          return xx.some((function(xx, Zx) {
            return xx[0] === px && (gx = Zx, !0)
          })), gx
        }
        return function() {
          function px() {
            this.__entries__ = []
          }
          return Object.defineProperty(px.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), px.prototype.get = function(px) {
            var gx = xx(this.__entries__, px),
              Zx = this.__entries__[gx];
            return Zx && Zx[1]
          }, px.prototype.set = function(px, gx) {
            var Zx = xx(this.__entries__, px);
            ~Zx ? this.__entries__[Zx][1] = gx : this.__entries__.push([px, gx])
          }, px.prototype.delete = function(px) {
            var gx = this.__entries__,
              Zx = xx(gx, px);
            ~Zx && gx.splice(Zx, 1)
          }, px.prototype.has = function(px) {
            return !!~xx(this.__entries__, px)
          }, px.prototype.clear = function() {
            this.__entries__.splice(0)
          }, px.prototype.forEach = function(xx, px) {
            void 0 === px && (px = null);
            for (var gx = 0, Zx = this.__entries__; gx < Zx.length; gx++) {
              var Px = Zx[gx];
              xx.call(px, Px[1], Px[0])
            }
          }, px
        }()
      }(),
      Px = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      Ux = "undefined" !== typeof gx.g && gx.g.Math === Math ? gx.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      bx = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(Ux) : function(xx) {
        return setTimeout((function() {
          return xx(Date.now())
        }), 1e3 / 60)
      };
    var Fx = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      fx = "undefined" !== typeof MutationObserver,
      zx = function() {
        function xx() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(xx, px) {
            var gx = !1,
              Zx = !1,
              Px = 0;

            function Ux() {
              gx && (gx = !1, xx()), Zx && fx()
            }

            function Fx() {
              bx(Ux)
            }

            function fx() {
              var xx = Date.now();
              if (gx) {
                if (xx - Px < 2) return;
                Zx = !0
              } else gx = !0, Zx = !1, setTimeout(Fx, px);
              Px = xx
            }
            return fx
          }(this.refresh.bind(this), 20)
        }
        return xx.prototype.addObserver = function(xx) {
          ~this.observers_.indexOf(xx) || this.observers_.push(xx), this.connected_ || this.connect_()
        }, xx.prototype.removeObserver = function(xx) {
          var px = this.observers_,
            gx = px.indexOf(xx);
          ~gx && px.splice(gx, 1), !px.length && this.connected_ && this.disconnect_()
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
          Px && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), fx ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, xx.prototype.disconnect_ = function() {
          Px && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, xx.prototype.onTransitionEnd_ = function(xx) {
          var px = xx.propertyName,
            gx = void 0 === px ? "" : px;
          Fx.some((function(xx) {
            return !!~gx.indexOf(xx)
          })) && this.refresh()
        }, xx.getInstance = function() {
          return this.instance_ || (this.instance_ = new xx), this.instance_
        }, xx.instance_ = null, xx
      }(),
      kx = function(xx, px) {
        for (var gx = 0, Zx = Object.keys(px); gx < Zx.length; gx++) {
          var Px = Zx[gx];
          Object.defineProperty(xx, Px, {
            value: px[Px],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return xx
      },
      sx = function(xx) {
        return xx && xx.ownerDocument && xx.ownerDocument.defaultView || Ux
      },
      ax = vx(0, 0, 0, 0);

    function wx(xx) {
      return parseFloat(xx) || 0
    }

    function Nx(xx) {
      for (var px = [], gx = 1; gx < arguments.length; gx++) px[gx - 1] = arguments[gx];
      return px.reduce((function(px, gx) {
        return px + wx(xx["border-" + gx + "-width"])
      }), 0)
    }

    function lx(xx) {
      var px = xx.clientWidth,
        gx = xx.clientHeight;
      if (!px && !gx) return ax;
      var Zx = sx(xx).getComputedStyle(xx),
        Px = function(xx) {
          for (var px = {}, gx = 0, Zx = ["top", "right", "bottom", "left"]; gx < Zx.length; gx++) {
            var Px = Zx[gx],
              Ux = xx["padding-" + Px];
            px[Px] = wx(Ux)
          }
          return px
        }(Zx),
        Ux = Px.left + Px.right,
        bx = Px.top + Px.bottom,
        Fx = wx(Zx.width),
        fx = wx(Zx.height);
      if ("border-box" === Zx.boxSizing && (Math.round(Fx + Ux) !== px && (Fx -= Nx(Zx, "left", "right") + Ux), Math.round(fx + bx) !== gx && (fx -= Nx(Zx, "top", "bottom") + bx)), ! function(xx) {
          return xx === sx(xx).document.documentElement
        }(xx)) {
        var zx = Math.round(Fx + Ux) - px,
          kx = Math.round(fx + bx) - gx;
        1 !== Math.abs(zx) && (Fx -= zx), 1 !== Math.abs(kx) && (fx -= kx)
      }
      return vx(Px.left, Px.top, Fx, fx)
    }
    var Ix = "undefined" !== typeof SVGGraphicsElement ? function(xx) {
      return xx instanceof sx(xx).SVGGraphicsElement
    } : function(xx) {
      return xx instanceof sx(xx).SVGElement && "function" === typeof xx.getBBox
    };

    function cx(xx) {
      return Px ? Ix(xx) ? function(xx) {
        var px = xx.getBBox();
        return vx(0, 0, px.width, px.height)
      }(xx) : lx(xx) : ax
    }

    function vx(xx, px, gx, Zx) {
      return {
        x: xx,
        y: px,
        width: gx,
        height: Zx
      }
    }
    var dx = function() {
        function xx(xx) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = vx(0, 0, 0, 0), this.target = xx
        }
        return xx.prototype.isActive = function() {
          var xx = cx(this.target);
          return this.contentRect_ = xx, xx.width !== this.broadcastWidth || xx.height !== this.broadcastHeight
        }, xx.prototype.broadcastRect = function() {
          var xx = this.contentRect_;
          return this.broadcastWidth = xx.width, this.broadcastHeight = xx.height, xx
        }, xx
      }(),
      Yx = function(xx, px) {
        var gx = function(xx) {
          var px = xx.x,
            gx = xx.y,
            Zx = xx.width,
            Px = xx.height,
            Ux = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            bx = Object.create(Ux.prototype);
          return kx(bx, {
            x: px,
            y: gx,
            width: Zx,
            height: Px,
            top: gx,
            right: px + Zx,
            bottom: Px + gx,
            left: px
          }), bx
        }(px);
        kx(this, {
          target: xx,
          contentRect: gx
        })
      },
      qx = function() {
        function xx(xx, px, gx) {
          if (this.activeObservations_ = [], this.observations_ = new Zx, "function" !== typeof xx) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = xx, this.controller_ = px, this.callbackCtx_ = gx
        }
        return xx.prototype.observe = function(xx) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(xx instanceof sx(xx).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var px = this.observations_;
            px.has(xx) || (px.set(xx, new dx(xx)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, xx.prototype.unobserve = function(xx) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(xx instanceof sx(xx).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var px = this.observations_;
            px.has(xx) && (px.delete(xx), px.size || this.controller_.removeObserver(this))
          }
        }, xx.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, xx.prototype.gatherActive = function() {
          var xx = this;
          this.clearActive(), this.observations_.forEach((function(px) {
            px.isActive() && xx.activeObservations_.push(px)
          }))
        }, xx.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var xx = this.callbackCtx_,
              px = this.activeObservations_.map((function(xx) {
                return new Yx(xx.target, xx.broadcastRect())
              }));
            this.callback_.call(xx, px, xx), this.clearActive()
          }
        }, xx.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, xx.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, xx
      }(),
      hx = "undefined" !== typeof WeakMap ? new WeakMap : new Zx,
      nx = function xx(px) {
        if (!(this instanceof xx)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var gx = zx.getInstance(),
          Zx = new qx(px, gx, this);
        hx.set(this, Zx)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(xx) {
      nx.prototype[xx] = function() {
        var px;
        return (px = hx.get(this))[xx].apply(px, arguments)
      }
    }));
    const ox = "undefined" !== typeof Ux.ResizeObserver ? Ux.ResizeObserver : nx
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);