export const id = 148;
export const ids = [148];
export const modules = {
  9348: (pp, op, gp) => {
    function Zp(pp) {
      return Zp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, Zp(pp)
    }
    Object.defineProperty(op, "__esModule", {
      value: !0
    }), op.default = void 0;
    var Tp = lp(gp(1396)),
      zp = function(pp, op) {
        if (!op && pp && pp.__esModule) return pp;
        if (null === pp || "object" !== Zp(pp) && "function" !== typeof pp) return {
          default: pp
        };
        var gp = Ip(op);
        if (gp && gp.has(pp)) return gp.get(pp);
        var Tp = {},
          zp = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var Op in pp)
          if ("default" !== Op && Object.prototype.hasOwnProperty.call(pp, Op)) {
            var Dp = zp ? Object.getOwnPropertyDescriptor(pp, Op) : null;
            Dp && (Dp.get || Dp.set) ? Object.defineProperty(Tp, Op, Dp) : Tp[Op] = pp[Op]
          } Tp.default = pp, gp && gp.set(pp, Tp);
        return Tp
      }(gp(64)),
      Op = lp(gp(7600)),
      Dp = lp(gp(9357)),
      ap = gp(9359),
      Bp = gp(1620);

    function Ip(pp) {
      if ("function" !== typeof WeakMap) return null;
      var op = new WeakMap,
        gp = new WeakMap;
      return (Ip = function(pp) {
        return pp ? gp : op
      })(pp)
    }

    function lp(pp) {
      return pp && pp.__esModule ? pp : {
        default: pp
      }
    }

    function bp(pp, op) {
      var gp = "undefined" !== typeof Symbol && pp[Symbol.iterator] || pp["@@iterator"];
      if (!gp) {
        if (Array.isArray(pp) || (gp = function(pp, op) {
            if (!pp) return;
            if ("string" === typeof pp) return jp(pp, op);
            var gp = Object.prototype.toString.call(pp).slice(8, -1);
            "Object" === gp && pp.constructor && (gp = pp.constructor.name);
            if ("Map" === gp || "Set" === gp) return Array.from(pp);
            if ("Arguments" === gp || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gp)) return jp(pp, op)
          }(pp)) || op && pp && "number" === typeof pp.length) {
          gp && (pp = gp);
          var Zp = 0,
            Tp = function() {};
          return {
            s: Tp,
            n: function() {
              return Zp >= pp.length ? {
                done: !0
              } : {
                done: !1,
                value: pp[Zp++]
              }
            },
            e: function(pp) {
              throw pp
            },
            f: Tp
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var zp, Op = !0,
        Dp = !1;
      return {
        s: function() {
          gp = gp.call(pp)
        },
        n: function() {
          var pp = gp.next();
          return Op = pp.done, pp
        },
        e: function(pp) {
          Dp = !0, zp = pp
        },
        f: function() {
          try {
            Op || null == gp.return || gp.return()
          } finally {
            if (Dp) throw zp
          }
        }
      }
    }

    function jp(pp, op) {
      (null == op || op > pp.length) && (op = pp.length);
      for (var gp = 0, Zp = new Array(op); gp < op; gp++) Zp[gp] = pp[gp];
      return Zp
    }

    function qp(pp, op) {
      for (var gp = 0; gp < op.length; gp++) {
        var Zp = op[gp];
        Zp.enumerable = Zp.enumerable || !1, Zp.configurable = !0, "value" in Zp && (Zp.writable = !0), Object.defineProperty(pp, Zp.key, Zp)
      }
    }

    function Cp(pp, op) {
      return Cp = Object.setPrototypeOf || function(pp, op) {
        return pp.__proto__ = op, pp
      }, Cp(pp, op)
    }

    function ip(pp) {
      var op = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (pp) {
          return !1
        }
      }();
      return function() {
        var gp, Tp = rp(pp);
        if (op) {
          var zp = rp(this).constructor;
          gp = Reflect.construct(Tp, arguments, zp)
        } else gp = Tp.apply(this, arguments);
        return function(pp, op) {
          if (op && ("object" === Zp(op) || "function" === typeof op)) return op;
          if (void 0 !== op) throw new TypeError("Derived constructors may only return object or undefined");
          return Up(pp)
        }(this, gp)
      }
    }

    function Up(pp) {
      if (void 0 === pp) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return pp
    }

    function rp(pp) {
      return rp = Object.setPrototypeOf ? Object.getPrototypeOf : function(pp) {
        return pp.__proto__ || Object.getPrototypeOf(pp)
      }, rp(pp)
    }

    function dp(pp, op, gp) {
      return op in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }
    var Vp = {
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
      vp = function(pp) {
        ! function(pp, op) {
          if ("function" !== typeof op && null !== op) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(pp, "prototype", {
            value: Object.create(op && op.prototype, {
              constructor: {
                value: pp,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), op && Cp(pp, op)
        }(Op, pp);
        var op, gp, Zp, zp = ip(Op);

        function Op(pp, op) {
          var gp;
          return function(pp, op) {
            if (!(pp instanceof op)) throw new TypeError("Cannot call a class as a function")
          }(this, Op), dp(Up(gp = zp.call(this, pp, op)), "handleFormat", (function(pp) {
            var op = gp.props.format;
            return op ? op(pp) : pp
          })), dp(Up(gp), "handleUpdate", (function() {
            if (gp.slider) {
              var pp = gp.props.orientation,
                op = (0, ap.capitalize)(Vp.orientation[pp].dimension),
                Zp = gp.slider["offset".concat(op)],
                Tp = gp.handle["offset".concat(op)];
              gp.setState({
                limit: Zp - Tp,
                grab: Tp / 2
              })
            }
          })), dp(Up(gp), "handleStart", (function(pp) {
            var op = gp.props.onChangeStart;
            document.addEventListener("mousemove", gp.handleDrag), document.addEventListener("mouseup", gp.handleEnd), gp.setState({
              active: !0
            }, (function() {
              op && op(pp)
            }))
          })), dp(Up(gp), "handleDrag", (function(pp) {
            pp.stopPropagation();
            var op = gp.props.onChange,
              Zp = pp.target,
              Tp = Zp.className,
              zp = Zp.classList,
              Op = Zp.dataset;
            if (op && "rangeslider__labels" !== Tp) {
              var Dp = gp.position(pp);
              zp && zp.contains("rangeslider__label-item") && Op.value && (Dp = parseFloat(Op.value)), op && op(Dp, pp)
            }
          })), dp(Up(gp), "handleEnd", (function(pp) {
            var op = gp.props.onChangeComplete;
            gp.setState({
              active: !1
            }, (function() {
              op && op(pp)
            })), document.removeEventListener("mousemove", gp.handleDrag), document.removeEventListener("mouseup", gp.handleEnd)
          })), dp(Up(gp), "handleKeyDown", (function(pp) {
            pp.preventDefault();
            var op, Zp = pp.keyCode,
              Tp = gp.props,
              zp = Tp.value,
              Op = Tp.min,
              Dp = Tp.max,
              ap = Tp.step,
              Bp = Tp.onChange;
            switch (Zp) {
              case 38:
              case 39:
                op = zp + ap > Dp ? Dp : zp + ap, Bp && Bp(op, pp);
                break;
              case 37:
              case 40:
                op = zp - ap < Op ? Op : zp - ap, Bp && Bp(op, pp)
            }
          })), dp(Up(gp), "getPositionFromValue", (function(pp) {
            var op = gp.state.limit,
              Zp = gp.props,
              Tp = Zp.min,
              zp = (pp - Tp) / (Zp.max - Tp);
            return Math.round(zp * op)
          })), dp(Up(gp), "getValueFromPosition", (function(pp) {
            var op = gp.state.limit,
              Zp = gp.props,
              Tp = Zp.orientation,
              zp = Zp.min,
              Op = Zp.max,
              Dp = Zp.step,
              Bp = (0, ap.clamp)(pp, 0, op) / (op || 1),
              Ip = Dp * Math.round(Bp * (Op - zp) / Dp),
              lp = "horizontal" === Tp ? Ip + zp : Op - Ip;
            return (0, ap.clamp)(lp, zp, Op)
          })), dp(Up(gp), "position", (function(pp) {
            var op = gp.state.grab,
              Zp = gp.props,
              Tp = Zp.orientation,
              zp = Zp.reverse,
              Op = gp.slider,
              Dp = Vp.orientation[Tp].coordinate,
              Bp = zp ? Vp.orientation[Tp].reverseDirection : Vp.orientation[Tp].direction,
              Ip = "client".concat((0, ap.capitalize)(Dp)),
              lp = pp.touches ? pp.touches[0][Ip] : pp[Ip],
              bp = Op.getBoundingClientRect()[Bp],
              jp = zp ? bp - lp - op : lp - bp - op;
            return gp.getValueFromPosition(jp)
          })), dp(Up(gp), "coordinates", (function(pp) {
            var op = gp.state,
              Zp = op.limit,
              Tp = op.grab,
              zp = gp.props.orientation,
              Op = gp.getValueFromPosition(pp),
              Dp = gp.getPositionFromValue(Op),
              ap = "horizontal" === zp ? Dp + Tp : Dp;
            return {
              fill: "horizontal" === zp ? ap : Zp - ap,
              handle: ap,
              label: ap
            }
          })), dp(Up(gp), "renderLabels", (function(pp) {
            return (0, Bp.jsx)("ul", {
              ref: function(pp) {
                gp.labels = pp
              },
              className: (0, Tp.default)("rangeslider__labels"),
              children: pp
            })
          })), gp.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, gp
        }
        return op = Op, (gp = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new Dp.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var pp = this,
              op = this.props,
              gp = op.value,
              Zp = op.orientation,
              zp = op.className,
              Op = op.tooltip,
              Dp = op.reverse,
              ap = op.labels,
              Ip = op.min,
              lp = op.max,
              jp = op.handleLabel,
              qp = this.state.active,
              Cp = Vp.orientation[Zp].dimension,
              ip = Dp ? Vp.orientation[Zp].reverseDirection : Vp.orientation[Zp].direction,
              Up = this.getPositionFromValue(gp),
              rp = this.coordinates(Up),
              vp = dp({}, Cp, "".concat(rp.fill, "px")),
              Sp = dp({}, ip, "".concat(rp.handle, "px")),
              Rp = Op && qp,
              Fp = [],
              Ap = Object.keys(ap);
            if (Ap.length > 0) {
              var yp, sp = bp(Ap = Ap.sort((function(pp, op) {
                return Dp ? pp - op : op - pp
              })));
              try {
                for (sp.s(); !(yp = sp.n()).done;) {
                  var Jp = yp.value,
                    Lp = this.getPositionFromValue(Jp),
                    kp = this.coordinates(Lp),
                    Mp = dp({}, ip, "".concat(kp.label, "px"));
                  Fp.push((0, Bp.jsx)("li", {
                    className: (0, Tp.default)("rangeslider__label-item"),
                    "data-value": Jp,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: Mp,
                    children: this.props.labels[Jp]
                  }, Jp))
                }
              } catch (np) {
                sp.e(np)
              } finally {
                sp.f()
              }
            }
            return (0, Bp.jsxs)("div", {
              ref: function(op) {
                pp.slider = op
              },
              className: (0, Tp.default)("rangeslider", "rangeslider-".concat(Zp), {
                "rangeslider-reverse": Dp
              }, zp),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": Ip,
              "aria-valuemax": lp,
              "aria-valuenow": gp,
              "aria-orientation": Zp,
              children: [(0, Bp.jsx)("div", {
                className: "rangeslider__fill",
                style: vp
              }), (0, Bp.jsxs)("div", {
                ref: function(op) {
                  pp.handle = op
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: Sp,
                tabIndex: 0,
                children: [Rp && (0, Bp.jsx)("div", {
                  ref: function(op) {
                    pp.tooltip = op
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, Bp.jsx)("span", {
                    children: this.handleFormat(gp)
                  })
                }), (0, Bp.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: jp
                })]
              }), ap && this.renderLabels(Fp)]
            })
          }
        }]) && qp(op.prototype, gp), Zp && qp(op, Zp), Object.defineProperty(op, "prototype", {
          writable: !1
        }), Op
      }(zp.Component);
    dp(vp, "propTypes", {
      min: Op.default.number,
      max: Op.default.number,
      step: Op.default.number,
      value: Op.default.number,
      orientation: Op.default.string,
      tooltip: Op.default.bool,
      reverse: Op.default.bool,
      labels: Op.default.object,
      handleLabel: Op.default.string,
      format: Op.default.func,
      onChangeStart: Op.default.func,
      onChange: Op.default.func,
      onChangeComplete: Op.default.func
    }), dp(vp, "defaultProps", {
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
    var Sp = vp;
    op.default = Sp
  },
  9341: (pp, op, gp) => {
    var Zp;
    op.b = void 0;
    var Tp = ((Zp = gp(9348)) && Zp.__esModule ? Zp : {
      default: Zp
    }).default;
    op.b = Tp
  },
  9359: (pp, op) => {
    Object.defineProperty(op, "__esModule", {
      value: !0
    }), op.capitalize = function(pp) {
      return pp.charAt(0).toUpperCase() + pp.substr(1)
    }, op.clamp = function(pp, op, gp) {
      return Math.min(Math.max(pp, op), gp)
    }
  },
  7603: (pp, op, gp) => {
    var Zp = gp(7610);

    function Tp() {}

    function zp() {}
    zp.resetWarningCache = Tp, pp.exports = function() {
      function pp(pp, op, gp, Tp, zp, Op) {
        if (Op !== Zp) {
          var Dp = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Dp.name = "Invariant Violation", Dp
        }
      }

      function op() {
        return pp
      }
      pp.isRequired = pp;
      var gp = {
        array: pp,
        bigint: pp,
        bool: pp,
        func: pp,
        number: pp,
        object: pp,
        string: pp,
        symbol: pp,
        any: pp,
        arrayOf: op,
        element: pp,
        elementType: pp,
        instanceOf: op,
        node: pp,
        objectOf: op,
        oneOf: op,
        oneOfType: op,
        shape: op,
        exact: op,
        checkPropTypes: zp,
        resetWarningCache: Tp
      };
      return gp.PropTypes = gp, gp
    }
  },
  7600: (pp, op, gp) => {
    pp.exports = gp(7603)()
  },
  7610: pp => {
    pp.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9357: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => Fp
    });
    var Zp = function() {
        if ("undefined" !== typeof Map) return Map;

        function pp(pp, op) {
          var gp = -1;
          return pp.some((function(pp, Zp) {
            return pp[0] === op && (gp = Zp, !0)
          })), gp
        }
        return function() {
          function op() {
            this.__entries__ = []
          }
          return Object.defineProperty(op.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), op.prototype.get = function(op) {
            var gp = pp(this.__entries__, op),
              Zp = this.__entries__[gp];
            return Zp && Zp[1]
          }, op.prototype.set = function(op, gp) {
            var Zp = pp(this.__entries__, op);
            ~Zp ? this.__entries__[Zp][1] = gp : this.__entries__.push([op, gp])
          }, op.prototype.delete = function(op) {
            var gp = this.__entries__,
              Zp = pp(gp, op);
            ~Zp && gp.splice(Zp, 1)
          }, op.prototype.has = function(op) {
            return !!~pp(this.__entries__, op)
          }, op.prototype.clear = function() {
            this.__entries__.splice(0)
          }, op.prototype.forEach = function(pp, op) {
            void 0 === op && (op = null);
            for (var gp = 0, Zp = this.__entries__; gp < Zp.length; gp++) {
              var Tp = Zp[gp];
              pp.call(op, Tp[1], Tp[0])
            }
          }, op
        }()
      }(),
      Tp = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      zp = "undefined" !== typeof gp.g && gp.g.Math === Math ? gp.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      Op = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(zp) : function(pp) {
        return setTimeout((function() {
          return pp(Date.now())
        }), 1e3 / 60)
      };
    var Dp = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      ap = "undefined" !== typeof MutationObserver,
      Bp = function() {
        function pp() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(pp, op) {
            var gp = !1,
              Zp = !1,
              Tp = 0;

            function zp() {
              gp && (gp = !1, pp()), Zp && ap()
            }

            function Dp() {
              Op(zp)
            }

            function ap() {
              var pp = Date.now();
              if (gp) {
                if (pp - Tp < 2) return;
                Zp = !0
              } else gp = !0, Zp = !1, setTimeout(Dp, op);
              Tp = pp
            }
            return ap
          }(this.refresh.bind(this), 20)
        }
        return pp.prototype.addObserver = function(pp) {
          ~this.observers_.indexOf(pp) || this.observers_.push(pp), this.connected_ || this.connect_()
        }, pp.prototype.removeObserver = function(pp) {
          var op = this.observers_,
            gp = op.indexOf(pp);
          ~gp && op.splice(gp, 1), !op.length && this.connected_ && this.disconnect_()
        }, pp.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, pp.prototype.updateObservers_ = function() {
          var pp = this.observers_.filter((function(pp) {
            return pp.gatherActive(), pp.hasActive()
          }));
          return pp.forEach((function(pp) {
            return pp.broadcastActive()
          })), pp.length > 0
        }, pp.prototype.connect_ = function() {
          Tp && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), ap ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, pp.prototype.disconnect_ = function() {
          Tp && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, pp.prototype.onTransitionEnd_ = function(pp) {
          var op = pp.propertyName,
            gp = void 0 === op ? "" : op;
          Dp.some((function(pp) {
            return !!~gp.indexOf(pp)
          })) && this.refresh()
        }, pp.getInstance = function() {
          return this.instance_ || (this.instance_ = new pp), this.instance_
        }, pp.instance_ = null, pp
      }(),
      Ip = function(pp, op) {
        for (var gp = 0, Zp = Object.keys(op); gp < Zp.length; gp++) {
          var Tp = Zp[gp];
          Object.defineProperty(pp, Tp, {
            value: op[Tp],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return pp
      },
      lp = function(pp) {
        return pp && pp.ownerDocument && pp.ownerDocument.defaultView || zp
      },
      bp = rp(0, 0, 0, 0);

    function jp(pp) {
      return parseFloat(pp) || 0
    }

    function qp(pp) {
      for (var op = [], gp = 1; gp < arguments.length; gp++) op[gp - 1] = arguments[gp];
      return op.reduce((function(op, gp) {
        return op + jp(pp["border-" + gp + "-width"])
      }), 0)
    }

    function Cp(pp) {
      var op = pp.clientWidth,
        gp = pp.clientHeight;
      if (!op && !gp) return bp;
      var Zp = lp(pp).getComputedStyle(pp),
        Tp = function(pp) {
          for (var op = {}, gp = 0, Zp = ["top", "right", "bottom", "left"]; gp < Zp.length; gp++) {
            var Tp = Zp[gp],
              zp = pp["padding-" + Tp];
            op[Tp] = jp(zp)
          }
          return op
        }(Zp),
        zp = Tp.left + Tp.right,
        Op = Tp.top + Tp.bottom,
        Dp = jp(Zp.width),
        ap = jp(Zp.height);
      if ("border-box" === Zp.boxSizing && (Math.round(Dp + zp) !== op && (Dp -= qp(Zp, "left", "right") + zp), Math.round(ap + Op) !== gp && (ap -= qp(Zp, "top", "bottom") + Op)), ! function(pp) {
          return pp === lp(pp).document.documentElement
        }(pp)) {
        var Bp = Math.round(Dp + zp) - op,
          Ip = Math.round(ap + Op) - gp;
        1 !== Math.abs(Bp) && (Dp -= Bp), 1 !== Math.abs(Ip) && (ap -= Ip)
      }
      return rp(Tp.left, Tp.top, Dp, ap)
    }
    var ip = "undefined" !== typeof SVGGraphicsElement ? function(pp) {
      return pp instanceof lp(pp).SVGGraphicsElement
    } : function(pp) {
      return pp instanceof lp(pp).SVGElement && "function" === typeof pp.getBBox
    };

    function Up(pp) {
      return Tp ? ip(pp) ? function(pp) {
        var op = pp.getBBox();
        return rp(0, 0, op.width, op.height)
      }(pp) : Cp(pp) : bp
    }

    function rp(pp, op, gp, Zp) {
      return {
        x: pp,
        y: op,
        width: gp,
        height: Zp
      }
    }
    var dp = function() {
        function pp(pp) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = rp(0, 0, 0, 0), this.target = pp
        }
        return pp.prototype.isActive = function() {
          var pp = Up(this.target);
          return this.contentRect_ = pp, pp.width !== this.broadcastWidth || pp.height !== this.broadcastHeight
        }, pp.prototype.broadcastRect = function() {
          var pp = this.contentRect_;
          return this.broadcastWidth = pp.width, this.broadcastHeight = pp.height, pp
        }, pp
      }(),
      Vp = function(pp, op) {
        var gp = function(pp) {
          var op = pp.x,
            gp = pp.y,
            Zp = pp.width,
            Tp = pp.height,
            zp = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            Op = Object.create(zp.prototype);
          return Ip(Op, {
            x: op,
            y: gp,
            width: Zp,
            height: Tp,
            top: gp,
            right: op + Zp,
            bottom: Tp + gp,
            left: op
          }), Op
        }(op);
        Ip(this, {
          target: pp,
          contentRect: gp
        })
      },
      vp = function() {
        function pp(pp, op, gp) {
          if (this.activeObservations_ = [], this.observations_ = new Zp, "function" !== typeof pp) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = pp, this.controller_ = op, this.callbackCtx_ = gp
        }
        return pp.prototype.observe = function(pp) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(pp instanceof lp(pp).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var op = this.observations_;
            op.has(pp) || (op.set(pp, new dp(pp)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, pp.prototype.unobserve = function(pp) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(pp instanceof lp(pp).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var op = this.observations_;
            op.has(pp) && (op.delete(pp), op.size || this.controller_.removeObserver(this))
          }
        }, pp.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, pp.prototype.gatherActive = function() {
          var pp = this;
          this.clearActive(), this.observations_.forEach((function(op) {
            op.isActive() && pp.activeObservations_.push(op)
          }))
        }, pp.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var pp = this.callbackCtx_,
              op = this.activeObservations_.map((function(pp) {
                return new Vp(pp.target, pp.broadcastRect())
              }));
            this.callback_.call(pp, op, pp), this.clearActive()
          }
        }, pp.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, pp.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, pp
      }(),
      Sp = "undefined" !== typeof WeakMap ? new WeakMap : new Zp,
      Rp = function pp(op) {
        if (!(this instanceof pp)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var gp = Bp.getInstance(),
          Zp = new vp(op, gp, this);
        Sp.set(this, Zp)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(pp) {
      Rp.prototype[pp] = function() {
        var op;
        return (op = Sp.get(this))[pp].apply(op, arguments)
      }
    }));
    const Fp = "undefined" !== typeof zp.ResizeObserver ? zp.ResizeObserver : Rp
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);