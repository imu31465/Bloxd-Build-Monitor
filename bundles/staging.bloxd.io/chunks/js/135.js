export const id = 135;
export const ids = [135];
export const modules = {
  7038: (bb, Lb, Qb) => {
    function Yb(bb) {
      return Yb = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(bb) {
        return typeof bb
      } : function(bb) {
        return bb && "function" == typeof Symbol && bb.constructor === Symbol && bb !== Symbol.prototype ? "symbol" : typeof bb
      }, Yb(bb)
    }
    Object.defineProperty(Lb, "__esModule", {
      value: !0
    }), Lb.default = void 0;
    var Vb = Fb(Qb(1385)),
      Hb = function(bb, Lb) {
        if (!Lb && bb && bb.__esModule) return bb;
        if (null === bb || "object" !== Yb(bb) && "function" !== typeof bb) return {
          default: bb
        };
        var Qb = Ab(Lb);
        if (Qb && Qb.has(bb)) return Qb.get(bb);
        var Vb = {},
          Hb = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var Sb in bb)
          if ("default" !== Sb && Object.prototype.hasOwnProperty.call(bb, Sb)) {
            var rb = Hb ? Object.getOwnPropertyDescriptor(bb, Sb) : null;
            rb && (rb.get || rb.set) ? Object.defineProperty(Vb, Sb, rb) : Vb[Sb] = bb[Sb]
          } Vb.default = bb, Qb && Qb.set(bb, Vb);
        return Vb
      }(Qb(73)),
      Sb = Fb(Qb(6997)),
      rb = Fb(Qb(7045)),
      fb = Qb(7054),
      mb = Qb(1569);

    function Ab(bb) {
      if ("function" !== typeof WeakMap) return null;
      var Lb = new WeakMap,
        Qb = new WeakMap;
      return (Ab = function(bb) {
        return bb ? Qb : Lb
      })(bb)
    }

    function Fb(bb) {
      return bb && bb.__esModule ? bb : {
        default: bb
      }
    }

    function wb(bb, Lb) {
      var Qb = "undefined" !== typeof Symbol && bb[Symbol.iterator] || bb["@@iterator"];
      if (!Qb) {
        if (Array.isArray(bb) || (Qb = function(bb, Lb) {
            if (!bb) return;
            if ("string" === typeof bb) return Xb(bb, Lb);
            var Qb = Object.prototype.toString.call(bb).slice(8, -1);
            "Object" === Qb && bb.constructor && (Qb = bb.constructor.name);
            if ("Map" === Qb || "Set" === Qb) return Array.from(bb);
            if ("Arguments" === Qb || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qb)) return Xb(bb, Lb)
          }(bb)) || Lb && bb && "number" === typeof bb.length) {
          Qb && (bb = Qb);
          var Yb = 0,
            Vb = function() {};
          return {
            s: Vb,
            n: function() {
              return Yb >= bb.length ? {
                done: !0
              } : {
                done: !1,
                value: bb[Yb++]
              }
            },
            e: function(bb) {
              throw bb
            },
            f: Vb
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Hb, Sb = !0,
        rb = !1;
      return {
        s: function() {
          Qb = Qb.call(bb)
        },
        n: function() {
          var bb = Qb.next();
          return Sb = bb.done, bb
        },
        e: function(bb) {
          rb = !0, Hb = bb
        },
        f: function() {
          try {
            Sb || null == Qb.return || Qb.return()
          } finally {
            if (rb) throw Hb
          }
        }
      }
    }

    function Xb(bb, Lb) {
      (null == Lb || Lb > bb.length) && (Lb = bb.length);
      for (var Qb = 0, Yb = new Array(Lb); Qb < Lb; Qb++) Yb[Qb] = bb[Qb];
      return Yb
    }

    function Gb(bb, Lb) {
      for (var Qb = 0; Qb < Lb.length; Qb++) {
        var Yb = Lb[Qb];
        Yb.enumerable = Yb.enumerable || !1, Yb.configurable = !0, "value" in Yb && (Yb.writable = !0), Object.defineProperty(bb, Yb.key, Yb)
      }
    }

    function Tb(bb, Lb) {
      return Tb = Object.setPrototypeOf || function(bb, Lb) {
        return bb.__proto__ = Lb, bb
      }, Tb(bb, Lb)
    }

    function kb(bb) {
      var Lb = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (bb) {
          return !1
        }
      }();
      return function() {
        var Qb, Vb = ab(bb);
        if (Lb) {
          var Hb = ab(this).constructor;
          Qb = Reflect.construct(Vb, arguments, Hb)
        } else Qb = Vb.apply(this, arguments);
        return function(bb, Lb) {
          if (Lb && ("object" === Yb(Lb) || "function" === typeof Lb)) return Lb;
          if (void 0 !== Lb) throw new TypeError("Derived constructors may only return object or undefined");
          return ib(bb)
        }(this, Qb)
      }
    }

    function ib(bb) {
      if (void 0 === bb) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return bb
    }

    function ab(bb) {
      return ab = Object.setPrototypeOf ? Object.getPrototypeOf : function(bb) {
        return bb.__proto__ || Object.getPrototypeOf(bb)
      }, ab(bb)
    }

    function lb(bb, Lb, Qb) {
      return Lb in bb ? Object.defineProperty(bb, Lb, {
        value: Qb,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : bb[Lb] = Qb, bb
    }
    var Nb = {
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
      sb = function(bb) {
        ! function(bb, Lb) {
          if ("function" !== typeof Lb && null !== Lb) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(bb, "prototype", {
            value: Object.create(Lb && Lb.prototype, {
              constructor: {
                value: bb,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), Lb && Tb(bb, Lb)
        }(Sb, bb);
        var Lb, Qb, Yb, Hb = kb(Sb);

        function Sb(bb, Lb) {
          var Qb;
          return function(bb, Lb) {
            if (!(bb instanceof Lb)) throw new TypeError("Cannot call a class as a function")
          }(this, Sb), lb(ib(Qb = Hb.call(this, bb, Lb)), "handleFormat", (function(bb) {
            var Lb = Qb.props.format;
            return Lb ? Lb(bb) : bb
          })), lb(ib(Qb), "handleUpdate", (function() {
            if (Qb.slider) {
              var bb = Qb.props.orientation,
                Lb = (0, fb.capitalize)(Nb.orientation[bb].dimension),
                Yb = Qb.slider["offset".concat(Lb)],
                Vb = Qb.handle["offset".concat(Lb)];
              Qb.setState({
                limit: Yb - Vb,
                grab: Vb / 2
              })
            }
          })), lb(ib(Qb), "handleStart", (function(bb) {
            var Lb = Qb.props.onChangeStart;
            document.addEventListener("mousemove", Qb.handleDrag), document.addEventListener("mouseup", Qb.handleEnd), Qb.setState({
              active: !0
            }, (function() {
              Lb && Lb(bb)
            }))
          })), lb(ib(Qb), "handleDrag", (function(bb) {
            bb.stopPropagation();
            var Lb = Qb.props.onChange,
              Yb = bb.target,
              Vb = Yb.className,
              Hb = Yb.classList,
              Sb = Yb.dataset;
            if (Lb && "rangeslider__labels" !== Vb) {
              var rb = Qb.position(bb);
              Hb && Hb.contains("rangeslider__label-item") && Sb.value && (rb = parseFloat(Sb.value)), Lb && Lb(rb, bb)
            }
          })), lb(ib(Qb), "handleEnd", (function(bb) {
            var Lb = Qb.props.onChangeComplete;
            Qb.setState({
              active: !1
            }, (function() {
              Lb && Lb(bb)
            })), document.removeEventListener("mousemove", Qb.handleDrag), document.removeEventListener("mouseup", Qb.handleEnd)
          })), lb(ib(Qb), "handleKeyDown", (function(bb) {
            bb.preventDefault();
            var Lb, Yb = bb.keyCode,
              Vb = Qb.props,
              Hb = Vb.value,
              Sb = Vb.min,
              rb = Vb.max,
              fb = Vb.step,
              mb = Vb.onChange;
            switch (Yb) {
              case 38:
              case 39:
                Lb = Hb + fb > rb ? rb : Hb + fb, mb && mb(Lb, bb);
                break;
              case 37:
              case 40:
                Lb = Hb - fb < Sb ? Sb : Hb - fb, mb && mb(Lb, bb)
            }
          })), lb(ib(Qb), "getPositionFromValue", (function(bb) {
            var Lb = Qb.state.limit,
              Yb = Qb.props,
              Vb = Yb.min,
              Hb = (bb - Vb) / (Yb.max - Vb);
            return Math.round(Hb * Lb)
          })), lb(ib(Qb), "getValueFromPosition", (function(bb) {
            var Lb = Qb.state.limit,
              Yb = Qb.props,
              Vb = Yb.orientation,
              Hb = Yb.min,
              Sb = Yb.max,
              rb = Yb.step,
              mb = (0, fb.clamp)(bb, 0, Lb) / (Lb || 1),
              Ab = rb * Math.round(mb * (Sb - Hb) / rb),
              Fb = "horizontal" === Vb ? Ab + Hb : Sb - Ab;
            return (0, fb.clamp)(Fb, Hb, Sb)
          })), lb(ib(Qb), "position", (function(bb) {
            var Lb = Qb.state.grab,
              Yb = Qb.props,
              Vb = Yb.orientation,
              Hb = Yb.reverse,
              Sb = Qb.slider,
              rb = Nb.orientation[Vb].coordinate,
              mb = Hb ? Nb.orientation[Vb].reverseDirection : Nb.orientation[Vb].direction,
              Ab = "client".concat((0, fb.capitalize)(rb)),
              Fb = bb.touches ? bb.touches[0][Ab] : bb[Ab],
              wb = Sb.getBoundingClientRect()[mb],
              Xb = Hb ? wb - Fb - Lb : Fb - wb - Lb;
            return Qb.getValueFromPosition(Xb)
          })), lb(ib(Qb), "coordinates", (function(bb) {
            var Lb = Qb.state,
              Yb = Lb.limit,
              Vb = Lb.grab,
              Hb = Qb.props.orientation,
              Sb = Qb.getValueFromPosition(bb),
              rb = Qb.getPositionFromValue(Sb),
              fb = "horizontal" === Hb ? rb + Vb : rb;
            return {
              fill: "horizontal" === Hb ? fb : Yb - fb,
              handle: fb,
              label: fb
            }
          })), lb(ib(Qb), "renderLabels", (function(bb) {
            return (0, mb.jsx)("ul", {
              ref: function(bb) {
                Qb.labels = bb
              },
              className: (0, Vb.default)("rangeslider__labels"),
              children: bb
            })
          })), Qb.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, Qb
        }
        return Lb = Sb, (Qb = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new rb.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var bb = this,
              Lb = this.props,
              Qb = Lb.value,
              Yb = Lb.orientation,
              Hb = Lb.className,
              Sb = Lb.tooltip,
              rb = Lb.reverse,
              fb = Lb.labels,
              Ab = Lb.min,
              Fb = Lb.max,
              Xb = Lb.handleLabel,
              Gb = this.state.active,
              Tb = Nb.orientation[Yb].dimension,
              kb = rb ? Nb.orientation[Yb].reverseDirection : Nb.orientation[Yb].direction,
              ib = this.getPositionFromValue(Qb),
              ab = this.coordinates(ib),
              sb = lb({}, Tb, "".concat(ab.fill, "px")),
              xb = lb({}, kb, "".concat(ab.handle, "px")),
              zb = Sb && Gb,
              Pb = [],
              gb = Object.keys(fb);
            if (gb.length > 0) {
              var Jb, eb = wb(gb = gb.sort((function(bb, Lb) {
                return rb ? bb - Lb : Lb - bb
              })));
              try {
                for (eb.s(); !(Jb = eb.n()).done;) {
                  var Kb = Jb.value,
                    pb = this.getPositionFromValue(Kb),
                    Mb = this.coordinates(pb),
                    ob = lb({}, kb, "".concat(Mb.label, "px"));
                  Pb.push((0, mb.jsx)("li", {
                    className: (0, Vb.default)("rangeslider__label-item"),
                    "data-value": Kb,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: ob,
                    children: this.props.labels[Kb]
                  }, Kb))
                }
              } catch (jb) {
                eb.e(jb)
              } finally {
                eb.f()
              }
            }
            return (0, mb.jsxs)("div", {
              ref: function(Lb) {
                bb.slider = Lb
              },
              className: (0, Vb.default)("rangeslider", "rangeslider-".concat(Yb), {
                "rangeslider-reverse": rb
              }, Hb),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": Ab,
              "aria-valuemax": Fb,
              "aria-valuenow": Qb,
              "aria-orientation": Yb,
              children: [(0, mb.jsx)("div", {
                className: "rangeslider__fill",
                style: sb
              }), (0, mb.jsxs)("div", {
                ref: function(Lb) {
                  bb.handle = Lb
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: xb,
                tabIndex: 0,
                children: [zb && (0, mb.jsx)("div", {
                  ref: function(Lb) {
                    bb.tooltip = Lb
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, mb.jsx)("span", {
                    children: this.handleFormat(Qb)
                  })
                }), (0, mb.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: Xb
                })]
              }), fb && this.renderLabels(Pb)]
            })
          }
        }]) && Gb(Lb.prototype, Qb), Yb && Gb(Lb, Yb), Object.defineProperty(Lb, "prototype", {
          writable: !1
        }), Sb
      }(Hb.Component);
    lb(sb, "propTypes", {
      min: Sb.default.number,
      max: Sb.default.number,
      step: Sb.default.number,
      value: Sb.default.number,
      orientation: Sb.default.string,
      tooltip: Sb.default.bool,
      reverse: Sb.default.bool,
      labels: Sb.default.object,
      handleLabel: Sb.default.string,
      format: Sb.default.func,
      onChangeStart: Sb.default.func,
      onChange: Sb.default.func,
      onChangeComplete: Sb.default.func
    }), lb(sb, "defaultProps", {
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
    var xb = sb;
    Lb.default = xb
  },
  7034: (bb, Lb, Qb) => {
    var Yb;
    Lb.b = void 0;
    var Vb = ((Yb = Qb(7038)) && Yb.__esModule ? Yb : {
      default: Yb
    }).default;
    Lb.b = Vb
  },
  7054: (bb, Lb) => {
    Object.defineProperty(Lb, "__esModule", {
      value: !0
    }), Lb.capitalize = function(bb) {
      return bb.charAt(0).toUpperCase() + bb.substr(1)
    }, Lb.clamp = function(bb, Lb, Qb) {
      return Math.min(Math.max(bb, Lb), Qb)
    }
  },
  7e3: (bb, Lb, Qb) => {
    var Yb = Qb(7006);

    function Vb() {}

    function Hb() {}
    Hb.resetWarningCache = Vb, bb.exports = function() {
      function bb(bb, Lb, Qb, Vb, Hb, Sb) {
        if (Sb !== Yb) {
          var rb = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw rb.name = "Invariant Violation", rb
        }
      }

      function Lb() {
        return bb
      }
      bb.isRequired = bb;
      var Qb = {
        array: bb,
        bigint: bb,
        bool: bb,
        func: bb,
        number: bb,
        object: bb,
        string: bb,
        symbol: bb,
        any: bb,
        arrayOf: Lb,
        element: bb,
        elementType: bb,
        instanceOf: Lb,
        node: bb,
        objectOf: Lb,
        oneOf: Lb,
        oneOfType: Lb,
        shape: Lb,
        exact: Lb,
        checkPropTypes: Hb,
        resetWarningCache: Vb
      };
      return Qb.PropTypes = Qb, Qb
    }
  },
  6997: (bb, Lb, Qb) => {
    bb.exports = Qb(7e3)()
  },
  7006: bb => {
    bb.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  7045: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => Pb
    });
    var Yb = function() {
        if ("undefined" !== typeof Map) return Map;

        function bb(bb, Lb) {
          var Qb = -1;
          return bb.some((function(bb, Yb) {
            return bb[0] === Lb && (Qb = Yb, !0)
          })), Qb
        }
        return function() {
          function Lb() {
            this.__entries__ = []
          }
          return Object.defineProperty(Lb.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), Lb.prototype.get = function(Lb) {
            var Qb = bb(this.__entries__, Lb),
              Yb = this.__entries__[Qb];
            return Yb && Yb[1]
          }, Lb.prototype.set = function(Lb, Qb) {
            var Yb = bb(this.__entries__, Lb);
            ~Yb ? this.__entries__[Yb][1] = Qb : this.__entries__.push([Lb, Qb])
          }, Lb.prototype.delete = function(Lb) {
            var Qb = this.__entries__,
              Yb = bb(Qb, Lb);
            ~Yb && Qb.splice(Yb, 1)
          }, Lb.prototype.has = function(Lb) {
            return !!~bb(this.__entries__, Lb)
          }, Lb.prototype.clear = function() {
            this.__entries__.splice(0)
          }, Lb.prototype.forEach = function(bb, Lb) {
            void 0 === Lb && (Lb = null);
            for (var Qb = 0, Yb = this.__entries__; Qb < Yb.length; Qb++) {
              var Vb = Yb[Qb];
              bb.call(Lb, Vb[1], Vb[0])
            }
          }, Lb
        }()
      }(),
      Vb = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      Hb = "undefined" !== typeof Qb.g && Qb.g.Math === Math ? Qb.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      Sb = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(Hb) : function(bb) {
        return setTimeout((function() {
          return bb(Date.now())
        }), 1e3 / 60)
      };
    var rb = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      fb = "undefined" !== typeof MutationObserver,
      mb = function() {
        function bb() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(bb, Lb) {
            var Qb = !1,
              Yb = !1,
              Vb = 0;

            function Hb() {
              Qb && (Qb = !1, bb()), Yb && fb()
            }

            function rb() {
              Sb(Hb)
            }

            function fb() {
              var bb = Date.now();
              if (Qb) {
                if (bb - Vb < 2) return;
                Yb = !0
              } else Qb = !0, Yb = !1, setTimeout(rb, Lb);
              Vb = bb
            }
            return fb
          }(this.refresh.bind(this), 20)
        }
        return bb.prototype.addObserver = function(bb) {
          ~this.observers_.indexOf(bb) || this.observers_.push(bb), this.connected_ || this.connect_()
        }, bb.prototype.removeObserver = function(bb) {
          var Lb = this.observers_,
            Qb = Lb.indexOf(bb);
          ~Qb && Lb.splice(Qb, 1), !Lb.length && this.connected_ && this.disconnect_()
        }, bb.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, bb.prototype.updateObservers_ = function() {
          var bb = this.observers_.filter((function(bb) {
            return bb.gatherActive(), bb.hasActive()
          }));
          return bb.forEach((function(bb) {
            return bb.broadcastActive()
          })), bb.length > 0
        }, bb.prototype.connect_ = function() {
          Vb && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), fb ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, bb.prototype.disconnect_ = function() {
          Vb && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, bb.prototype.onTransitionEnd_ = function(bb) {
          var Lb = bb.propertyName,
            Qb = void 0 === Lb ? "" : Lb;
          rb.some((function(bb) {
            return !!~Qb.indexOf(bb)
          })) && this.refresh()
        }, bb.getInstance = function() {
          return this.instance_ || (this.instance_ = new bb), this.instance_
        }, bb.instance_ = null, bb
      }(),
      Ab = function(bb, Lb) {
        for (var Qb = 0, Yb = Object.keys(Lb); Qb < Yb.length; Qb++) {
          var Vb = Yb[Qb];
          Object.defineProperty(bb, Vb, {
            value: Lb[Vb],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return bb
      },
      Fb = function(bb) {
        return bb && bb.ownerDocument && bb.ownerDocument.defaultView || Hb
      },
      wb = ab(0, 0, 0, 0);

    function Xb(bb) {
      return parseFloat(bb) || 0
    }

    function Gb(bb) {
      for (var Lb = [], Qb = 1; Qb < arguments.length; Qb++) Lb[Qb - 1] = arguments[Qb];
      return Lb.reduce((function(Lb, Qb) {
        return Lb + Xb(bb["border-" + Qb + "-width"])
      }), 0)
    }

    function Tb(bb) {
      var Lb = bb.clientWidth,
        Qb = bb.clientHeight;
      if (!Lb && !Qb) return wb;
      var Yb = Fb(bb).getComputedStyle(bb),
        Vb = function(bb) {
          for (var Lb = {}, Qb = 0, Yb = ["top", "right", "bottom", "left"]; Qb < Yb.length; Qb++) {
            var Vb = Yb[Qb],
              Hb = bb["padding-" + Vb];
            Lb[Vb] = Xb(Hb)
          }
          return Lb
        }(Yb),
        Hb = Vb.left + Vb.right,
        Sb = Vb.top + Vb.bottom,
        rb = Xb(Yb.width),
        fb = Xb(Yb.height);
      if ("border-box" === Yb.boxSizing && (Math.round(rb + Hb) !== Lb && (rb -= Gb(Yb, "left", "right") + Hb), Math.round(fb + Sb) !== Qb && (fb -= Gb(Yb, "top", "bottom") + Sb)), ! function(bb) {
          return bb === Fb(bb).document.documentElement
        }(bb)) {
        var mb = Math.round(rb + Hb) - Lb,
          Ab = Math.round(fb + Sb) - Qb;
        1 !== Math.abs(mb) && (rb -= mb), 1 !== Math.abs(Ab) && (fb -= Ab)
      }
      return ab(Vb.left, Vb.top, rb, fb)
    }
    var kb = "undefined" !== typeof SVGGraphicsElement ? function(bb) {
      return bb instanceof Fb(bb).SVGGraphicsElement
    } : function(bb) {
      return bb instanceof Fb(bb).SVGElement && "function" === typeof bb.getBBox
    };

    function ib(bb) {
      return Vb ? kb(bb) ? function(bb) {
        var Lb = bb.getBBox();
        return ab(0, 0, Lb.width, Lb.height)
      }(bb) : Tb(bb) : wb
    }

    function ab(bb, Lb, Qb, Yb) {
      return {
        x: bb,
        y: Lb,
        width: Qb,
        height: Yb
      }
    }
    var lb = function() {
        function bb(bb) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = ab(0, 0, 0, 0), this.target = bb
        }
        return bb.prototype.isActive = function() {
          var bb = ib(this.target);
          return this.contentRect_ = bb, bb.width !== this.broadcastWidth || bb.height !== this.broadcastHeight
        }, bb.prototype.broadcastRect = function() {
          var bb = this.contentRect_;
          return this.broadcastWidth = bb.width, this.broadcastHeight = bb.height, bb
        }, bb
      }(),
      Nb = function(bb, Lb) {
        var Qb = function(bb) {
          var Lb = bb.x,
            Qb = bb.y,
            Yb = bb.width,
            Vb = bb.height,
            Hb = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            Sb = Object.create(Hb.prototype);
          return Ab(Sb, {
            x: Lb,
            y: Qb,
            width: Yb,
            height: Vb,
            top: Qb,
            right: Lb + Yb,
            bottom: Vb + Qb,
            left: Lb
          }), Sb
        }(Lb);
        Ab(this, {
          target: bb,
          contentRect: Qb
        })
      },
      sb = function() {
        function bb(bb, Lb, Qb) {
          if (this.activeObservations_ = [], this.observations_ = new Yb, "function" !== typeof bb) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = bb, this.controller_ = Lb, this.callbackCtx_ = Qb
        }
        return bb.prototype.observe = function(bb) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(bb instanceof Fb(bb).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var Lb = this.observations_;
            Lb.has(bb) || (Lb.set(bb, new lb(bb)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, bb.prototype.unobserve = function(bb) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(bb instanceof Fb(bb).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var Lb = this.observations_;
            Lb.has(bb) && (Lb.delete(bb), Lb.size || this.controller_.removeObserver(this))
          }
        }, bb.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, bb.prototype.gatherActive = function() {
          var bb = this;
          this.clearActive(), this.observations_.forEach((function(Lb) {
            Lb.isActive() && bb.activeObservations_.push(Lb)
          }))
        }, bb.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var bb = this.callbackCtx_,
              Lb = this.activeObservations_.map((function(bb) {
                return new Nb(bb.target, bb.broadcastRect())
              }));
            this.callback_.call(bb, Lb, bb), this.clearActive()
          }
        }, bb.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, bb.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, bb
      }(),
      xb = "undefined" !== typeof WeakMap ? new WeakMap : new Yb,
      zb = function bb(Lb) {
        if (!(this instanceof bb)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var Qb = mb.getInstance(),
          Yb = new sb(Lb, Qb, this);
        xb.set(this, Yb)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(bb) {
      zb.prototype[bb] = function() {
        var Lb;
        return (Lb = xb.get(this))[bb].apply(Lb, arguments)
      }
    }));
    const Pb = "undefined" !== typeof Hb.ResizeObserver ? Hb.ResizeObserver : zb
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);