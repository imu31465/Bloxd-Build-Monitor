export const id = 144;
export const ids = [144];
export const modules = {
  8911: (rr, Wr, or) => {
    function mr(rr) {
      return mr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, mr(rr)
    }
    Object.defineProperty(Wr, "__esModule", {
      value: !0
    }), Wr.default = void 0;
    var xr = nr(or(1247)),
      Vr = function(rr, Wr) {
        if (!Wr && rr && rr.__esModule) return rr;
        if (null === rr || "object" !== mr(rr) && "function" !== typeof rr) return {
          default: rr
        };
        var or = Xr(Wr);
        if (or && or.has(rr)) return or.get(rr);
        var xr = {},
          Vr = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var Zr in rr)
          if ("default" !== Zr && Object.prototype.hasOwnProperty.call(rr, Zr)) {
            var dr = Vr ? Object.getOwnPropertyDescriptor(rr, Zr) : null;
            dr && (dr.get || dr.set) ? Object.defineProperty(xr, Zr, dr) : xr[Zr] = rr[Zr]
          } xr.default = rr, or && or.set(rr, xr);
        return xr
      }(or(68)),
      Zr = nr(or(7174)),
      dr = nr(or(8920)),
      Rr = or(8924),
      gr = or(1425);

    function Xr(rr) {
      if ("function" !== typeof WeakMap) return null;
      var Wr = new WeakMap,
        or = new WeakMap;
      return (Xr = function(rr) {
        return rr ? or : Wr
      })(rr)
    }

    function nr(rr) {
      return rr && rr.__esModule ? rr : {
        default: rr
      }
    }

    function Sr(rr, Wr) {
      var or = "undefined" !== typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
      if (!or) {
        if (Array.isArray(rr) || (or = function(rr, Wr) {
            if (!rr) return;
            if ("string" === typeof rr) return Er(rr, Wr);
            var or = Object.prototype.toString.call(rr).slice(8, -1);
            "Object" === or && rr.constructor && (or = rr.constructor.name);
            if ("Map" === or || "Set" === or) return Array.from(rr);
            if ("Arguments" === or || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(or)) return Er(rr, Wr)
          }(rr)) || Wr && rr && "number" === typeof rr.length) {
          or && (rr = or);
          var mr = 0,
            xr = function() {};
          return {
            s: xr,
            n: function() {
              return mr >= rr.length ? {
                done: !0
              } : {
                done: !1,
                value: rr[mr++]
              }
            },
            e: function(rr) {
              throw rr
            },
            f: xr
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Vr, Zr = !0,
        dr = !1;
      return {
        s: function() {
          or = or.call(rr)
        },
        n: function() {
          var rr = or.next();
          return Zr = rr.done, rr
        },
        e: function(rr) {
          dr = !0, Vr = rr
        },
        f: function() {
          try {
            Zr || null == or.return || or.return()
          } finally {
            if (dr) throw Vr
          }
        }
      }
    }

    function Er(rr, Wr) {
      (null == Wr || Wr > rr.length) && (Wr = rr.length);
      for (var or = 0, mr = new Array(Wr); or < Wr; or++) mr[or] = rr[or];
      return mr
    }

    function Br(rr, Wr) {
      for (var or = 0; or < Wr.length; or++) {
        var mr = Wr[or];
        mr.enumerable = mr.enumerable || !1, mr.configurable = !0, "value" in mr && (mr.writable = !0), Object.defineProperty(rr, mr.key, mr)
      }
    }

    function Nr(rr, Wr) {
      return Nr = Object.setPrototypeOf || function(rr, Wr) {
        return rr.__proto__ = Wr, rr
      }, Nr(rr, Wr)
    }

    function Ur(rr) {
      var Wr = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (rr) {
          return !1
        }
      }();
      return function() {
        var or, xr = Dr(rr);
        if (Wr) {
          var Vr = Dr(this).constructor;
          or = Reflect.construct(xr, arguments, Vr)
        } else or = xr.apply(this, arguments);
        return function(rr, Wr) {
          if (Wr && ("object" === mr(Wr) || "function" === typeof Wr)) return Wr;
          if (void 0 !== Wr) throw new TypeError("Derived constructors may only return object or undefined");
          return zr(rr)
        }(this, or)
      }
    }

    function zr(rr) {
      if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return rr
    }

    function Dr(rr) {
      return Dr = Object.setPrototypeOf ? Object.getPrototypeOf : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, Dr(rr)
    }

    function pr(rr, Wr, or) {
      return Wr in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }
    var Kr = {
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
      Lr = function(rr) {
        ! function(rr, Wr) {
          if ("function" !== typeof Wr && null !== Wr) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(rr, "prototype", {
            value: Object.create(Wr && Wr.prototype, {
              constructor: {
                value: rr,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), Wr && Nr(rr, Wr)
        }(Zr, rr);
        var Wr, or, mr, Vr = Ur(Zr);

        function Zr(rr, Wr) {
          var or;
          return function(rr, Wr) {
            if (!(rr instanceof Wr)) throw new TypeError("Cannot call a class as a function")
          }(this, Zr), pr(zr(or = Vr.call(this, rr, Wr)), "handleFormat", (function(rr) {
            var Wr = or.props.format;
            return Wr ? Wr(rr) : rr
          })), pr(zr(or), "handleUpdate", (function() {
            if (or.slider) {
              var rr = or.props.orientation,
                Wr = (0, Rr.capitalize)(Kr.orientation[rr].dimension),
                mr = or.slider["offset".concat(Wr)],
                xr = or.handle["offset".concat(Wr)];
              or.setState({
                limit: mr - xr,
                grab: xr / 2
              })
            }
          })), pr(zr(or), "handleStart", (function(rr) {
            var Wr = or.props.onChangeStart;
            document.addEventListener("mousemove", or.handleDrag), document.addEventListener("mouseup", or.handleEnd), or.setState({
              active: !0
            }, (function() {
              Wr && Wr(rr)
            }))
          })), pr(zr(or), "handleDrag", (function(rr) {
            rr.stopPropagation();
            var Wr = or.props.onChange,
              mr = rr.target,
              xr = mr.className,
              Vr = mr.classList,
              Zr = mr.dataset;
            if (Wr && "rangeslider__labels" !== xr) {
              var dr = or.position(rr);
              Vr && Vr.contains("rangeslider__label-item") && Zr.value && (dr = parseFloat(Zr.value)), Wr && Wr(dr, rr)
            }
          })), pr(zr(or), "handleEnd", (function(rr) {
            var Wr = or.props.onChangeComplete;
            or.setState({
              active: !1
            }, (function() {
              Wr && Wr(rr)
            })), document.removeEventListener("mousemove", or.handleDrag), document.removeEventListener("mouseup", or.handleEnd)
          })), pr(zr(or), "handleKeyDown", (function(rr) {
            rr.preventDefault();
            var Wr, mr = rr.keyCode,
              xr = or.props,
              Vr = xr.value,
              Zr = xr.min,
              dr = xr.max,
              Rr = xr.step,
              gr = xr.onChange;
            switch (mr) {
              case 38:
              case 39:
                Wr = Vr + Rr > dr ? dr : Vr + Rr, gr && gr(Wr, rr);
                break;
              case 37:
              case 40:
                Wr = Vr - Rr < Zr ? Zr : Vr - Rr, gr && gr(Wr, rr)
            }
          })), pr(zr(or), "getPositionFromValue", (function(rr) {
            var Wr = or.state.limit,
              mr = or.props,
              xr = mr.min,
              Vr = (rr - xr) / (mr.max - xr);
            return Math.round(Vr * Wr)
          })), pr(zr(or), "getValueFromPosition", (function(rr) {
            var Wr = or.state.limit,
              mr = or.props,
              xr = mr.orientation,
              Vr = mr.min,
              Zr = mr.max,
              dr = mr.step,
              gr = (0, Rr.clamp)(rr, 0, Wr) / (Wr || 1),
              Xr = dr * Math.round(gr * (Zr - Vr) / dr),
              nr = "horizontal" === xr ? Xr + Vr : Zr - Xr;
            return (0, Rr.clamp)(nr, Vr, Zr)
          })), pr(zr(or), "position", (function(rr) {
            var Wr = or.state.grab,
              mr = or.props,
              xr = mr.orientation,
              Vr = mr.reverse,
              Zr = or.slider,
              dr = Kr.orientation[xr].coordinate,
              gr = Vr ? Kr.orientation[xr].reverseDirection : Kr.orientation[xr].direction,
              Xr = "client".concat((0, Rr.capitalize)(dr)),
              nr = rr.touches ? rr.touches[0][Xr] : rr[Xr],
              Sr = Zr.getBoundingClientRect()[gr],
              Er = Vr ? Sr - nr - Wr : nr - Sr - Wr;
            return or.getValueFromPosition(Er)
          })), pr(zr(or), "coordinates", (function(rr) {
            var Wr = or.state,
              mr = Wr.limit,
              xr = Wr.grab,
              Vr = or.props.orientation,
              Zr = or.getValueFromPosition(rr),
              dr = or.getPositionFromValue(Zr),
              Rr = "horizontal" === Vr ? dr + xr : dr;
            return {
              fill: "horizontal" === Vr ? Rr : mr - Rr,
              handle: Rr,
              label: Rr
            }
          })), pr(zr(or), "renderLabels", (function(rr) {
            return (0, gr.jsx)("ul", {
              ref: function(rr) {
                or.labels = rr
              },
              className: (0, xr.default)("rangeslider__labels"),
              children: rr
            })
          })), or.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, or
        }
        return Wr = Zr, (or = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new dr.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var rr = this,
              Wr = this.props,
              or = Wr.value,
              mr = Wr.orientation,
              Vr = Wr.className,
              Zr = Wr.tooltip,
              dr = Wr.reverse,
              Rr = Wr.labels,
              Xr = Wr.min,
              nr = Wr.max,
              Er = Wr.handleLabel,
              Br = this.state.active,
              Nr = Kr.orientation[mr].dimension,
              Ur = dr ? Kr.orientation[mr].reverseDirection : Kr.orientation[mr].direction,
              zr = this.getPositionFromValue(or),
              Dr = this.coordinates(zr),
              Lr = pr({}, Nr, "".concat(Dr.fill, "px")),
              lr = pr({}, Ur, "".concat(Dr.handle, "px")),
              Qr = Zr && Br,
              Fr = [],
              ar = Object.keys(Rr);
            if (ar.length > 0) {
              var Cr, Ar = Sr(ar = ar.sort((function(rr, Wr) {
                return dr ? rr - Wr : Wr - rr
              })));
              try {
                for (Ar.s(); !(Cr = Ar.n()).done;) {
                  var fr = Cr.value,
                    wr = this.getPositionFromValue(fr),
                    Or = this.coordinates(wr),
                    kr = pr({}, Ur, "".concat(Or.label, "px"));
                  Fr.push((0, gr.jsx)("li", {
                    className: (0, xr.default)("rangeslider__label-item"),
                    "data-value": fr,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: kr,
                    children: this.props.labels[fr]
                  }, fr))
                }
              } catch (hr) {
                Ar.e(hr)
              } finally {
                Ar.f()
              }
            }
            return (0, gr.jsxs)("div", {
              ref: function(Wr) {
                rr.slider = Wr
              },
              className: (0, xr.default)("rangeslider", "rangeslider-".concat(mr), {
                "rangeslider-reverse": dr
              }, Vr),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": Xr,
              "aria-valuemax": nr,
              "aria-valuenow": or,
              "aria-orientation": mr,
              children: [(0, gr.jsx)("div", {
                className: "rangeslider__fill",
                style: Lr
              }), (0, gr.jsxs)("div", {
                ref: function(Wr) {
                  rr.handle = Wr
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: lr,
                tabIndex: 0,
                children: [Qr && (0, gr.jsx)("div", {
                  ref: function(Wr) {
                    rr.tooltip = Wr
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, gr.jsx)("span", {
                    children: this.handleFormat(or)
                  })
                }), (0, gr.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: Er
                })]
              }), Rr && this.renderLabels(Fr)]
            })
          }
        }]) && Br(Wr.prototype, or), mr && Br(Wr, mr), Object.defineProperty(Wr, "prototype", {
          writable: !1
        }), Zr
      }(Vr.Component);
    pr(Lr, "propTypes", {
      min: Zr.default.number,
      max: Zr.default.number,
      step: Zr.default.number,
      value: Zr.default.number,
      orientation: Zr.default.string,
      tooltip: Zr.default.bool,
      reverse: Zr.default.bool,
      labels: Zr.default.object,
      handleLabel: Zr.default.string,
      format: Zr.default.func,
      onChangeStart: Zr.default.func,
      onChange: Zr.default.func,
      onChangeComplete: Zr.default.func
    }), pr(Lr, "defaultProps", {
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
    var lr = Lr;
    Wr.default = lr
  },
  8902: (rr, Wr, or) => {
    var mr;
    Wr.c = void 0;
    var xr = ((mr = or(8911)) && mr.__esModule ? mr : {
      default: mr
    }).default;
    Wr.c = xr
  },
  8924: (rr, Wr) => {
    Object.defineProperty(Wr, "__esModule", {
      value: !0
    }), Wr.capitalize = function(rr) {
      return rr.charAt(0).toUpperCase() + rr.substr(1)
    }, Wr.clamp = function(rr, Wr, or) {
      return Math.min(Math.max(rr, Wr), or)
    }
  },
  7176: (rr, Wr, or) => {
    var mr = or(7179);

    function xr() {}

    function Vr() {}
    Vr.resetWarningCache = xr, rr.exports = function() {
      function rr(rr, Wr, or, xr, Vr, Zr) {
        if (Zr !== mr) {
          var dr = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw dr.name = "Invariant Violation", dr
        }
      }

      function Wr() {
        return rr
      }
      rr.isRequired = rr;
      var or = {
        array: rr,
        bigint: rr,
        bool: rr,
        func: rr,
        number: rr,
        object: rr,
        string: rr,
        symbol: rr,
        any: rr,
        arrayOf: Wr,
        element: rr,
        elementType: rr,
        instanceOf: Wr,
        node: rr,
        objectOf: Wr,
        oneOf: Wr,
        oneOfType: Wr,
        shape: Wr,
        exact: Wr,
        checkPropTypes: Vr,
        resetWarningCache: xr
      };
      return or.PropTypes = or, or
    }
  },
  7174: (rr, Wr, or) => {
    rr.exports = or(7176)()
  },
  7179: rr => {
    rr.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  8920: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => Fr
    });
    var mr = function() {
        if ("undefined" !== typeof Map) return Map;

        function rr(rr, Wr) {
          var or = -1;
          return rr.some((function(rr, mr) {
            return rr[0] === Wr && (or = mr, !0)
          })), or
        }
        return function() {
          function Wr() {
            this.__entries__ = []
          }
          return Object.defineProperty(Wr.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), Wr.prototype.get = function(Wr) {
            var or = rr(this.__entries__, Wr),
              mr = this.__entries__[or];
            return mr && mr[1]
          }, Wr.prototype.set = function(Wr, or) {
            var mr = rr(this.__entries__, Wr);
            ~mr ? this.__entries__[mr][1] = or : this.__entries__.push([Wr, or])
          }, Wr.prototype.delete = function(Wr) {
            var or = this.__entries__,
              mr = rr(or, Wr);
            ~mr && or.splice(mr, 1)
          }, Wr.prototype.has = function(Wr) {
            return !!~rr(this.__entries__, Wr)
          }, Wr.prototype.clear = function() {
            this.__entries__.splice(0)
          }, Wr.prototype.forEach = function(rr, Wr) {
            void 0 === Wr && (Wr = null);
            for (var or = 0, mr = this.__entries__; or < mr.length; or++) {
              var xr = mr[or];
              rr.call(Wr, xr[1], xr[0])
            }
          }, Wr
        }()
      }(),
      xr = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      Vr = "undefined" !== typeof or.g && or.g.Math === Math ? or.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      Zr = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(Vr) : function(rr) {
        return setTimeout((function() {
          return rr(Date.now())
        }), 1e3 / 60)
      };
    var dr = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      Rr = "undefined" !== typeof MutationObserver,
      gr = function() {
        function rr() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(rr, Wr) {
            var or = !1,
              mr = !1,
              xr = 0;

            function Vr() {
              or && (or = !1, rr()), mr && Rr()
            }

            function dr() {
              Zr(Vr)
            }

            function Rr() {
              var rr = Date.now();
              if (or) {
                if (rr - xr < 2) return;
                mr = !0
              } else or = !0, mr = !1, setTimeout(dr, Wr);
              xr = rr
            }
            return Rr
          }(this.refresh.bind(this), 20)
        }
        return rr.prototype.addObserver = function(rr) {
          ~this.observers_.indexOf(rr) || this.observers_.push(rr), this.connected_ || this.connect_()
        }, rr.prototype.removeObserver = function(rr) {
          var Wr = this.observers_,
            or = Wr.indexOf(rr);
          ~or && Wr.splice(or, 1), !Wr.length && this.connected_ && this.disconnect_()
        }, rr.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, rr.prototype.updateObservers_ = function() {
          var rr = this.observers_.filter((function(rr) {
            return rr.gatherActive(), rr.hasActive()
          }));
          return rr.forEach((function(rr) {
            return rr.broadcastActive()
          })), rr.length > 0
        }, rr.prototype.connect_ = function() {
          xr && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), Rr ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, rr.prototype.disconnect_ = function() {
          xr && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, rr.prototype.onTransitionEnd_ = function(rr) {
          var Wr = rr.propertyName,
            or = void 0 === Wr ? "" : Wr;
          dr.some((function(rr) {
            return !!~or.indexOf(rr)
          })) && this.refresh()
        }, rr.getInstance = function() {
          return this.instance_ || (this.instance_ = new rr), this.instance_
        }, rr.instance_ = null, rr
      }(),
      Xr = function(rr, Wr) {
        for (var or = 0, mr = Object.keys(Wr); or < mr.length; or++) {
          var xr = mr[or];
          Object.defineProperty(rr, xr, {
            value: Wr[xr],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return rr
      },
      nr = function(rr) {
        return rr && rr.ownerDocument && rr.ownerDocument.defaultView || Vr
      },
      Sr = Dr(0, 0, 0, 0);

    function Er(rr) {
      return parseFloat(rr) || 0
    }

    function Br(rr) {
      for (var Wr = [], or = 1; or < arguments.length; or++) Wr[or - 1] = arguments[or];
      return Wr.reduce((function(Wr, or) {
        return Wr + Er(rr["border-" + or + "-width"])
      }), 0)
    }

    function Nr(rr) {
      var Wr = rr.clientWidth,
        or = rr.clientHeight;
      if (!Wr && !or) return Sr;
      var mr = nr(rr).getComputedStyle(rr),
        xr = function(rr) {
          for (var Wr = {}, or = 0, mr = ["top", "right", "bottom", "left"]; or < mr.length; or++) {
            var xr = mr[or],
              Vr = rr["padding-" + xr];
            Wr[xr] = Er(Vr)
          }
          return Wr
        }(mr),
        Vr = xr.left + xr.right,
        Zr = xr.top + xr.bottom,
        dr = Er(mr.width),
        Rr = Er(mr.height);
      if ("border-box" === mr.boxSizing && (Math.round(dr + Vr) !== Wr && (dr -= Br(mr, "left", "right") + Vr), Math.round(Rr + Zr) !== or && (Rr -= Br(mr, "top", "bottom") + Zr)), ! function(rr) {
          return rr === nr(rr).document.documentElement
        }(rr)) {
        var gr = Math.round(dr + Vr) - Wr,
          Xr = Math.round(Rr + Zr) - or;
        1 !== Math.abs(gr) && (dr -= gr), 1 !== Math.abs(Xr) && (Rr -= Xr)
      }
      return Dr(xr.left, xr.top, dr, Rr)
    }
    var Ur = "undefined" !== typeof SVGGraphicsElement ? function(rr) {
      return rr instanceof nr(rr).SVGGraphicsElement
    } : function(rr) {
      return rr instanceof nr(rr).SVGElement && "function" === typeof rr.getBBox
    };

    function zr(rr) {
      return xr ? Ur(rr) ? function(rr) {
        var Wr = rr.getBBox();
        return Dr(0, 0, Wr.width, Wr.height)
      }(rr) : Nr(rr) : Sr
    }

    function Dr(rr, Wr, or, mr) {
      return {
        x: rr,
        y: Wr,
        width: or,
        height: mr
      }
    }
    var pr = function() {
        function rr(rr) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = Dr(0, 0, 0, 0), this.target = rr
        }
        return rr.prototype.isActive = function() {
          var rr = zr(this.target);
          return this.contentRect_ = rr, rr.width !== this.broadcastWidth || rr.height !== this.broadcastHeight
        }, rr.prototype.broadcastRect = function() {
          var rr = this.contentRect_;
          return this.broadcastWidth = rr.width, this.broadcastHeight = rr.height, rr
        }, rr
      }(),
      Kr = function(rr, Wr) {
        var or = function(rr) {
          var Wr = rr.x,
            or = rr.y,
            mr = rr.width,
            xr = rr.height,
            Vr = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            Zr = Object.create(Vr.prototype);
          return Xr(Zr, {
            x: Wr,
            y: or,
            width: mr,
            height: xr,
            top: or,
            right: Wr + mr,
            bottom: xr + or,
            left: Wr
          }), Zr
        }(Wr);
        Xr(this, {
          target: rr,
          contentRect: or
        })
      },
      Lr = function() {
        function rr(rr, Wr, or) {
          if (this.activeObservations_ = [], this.observations_ = new mr, "function" !== typeof rr) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = rr, this.controller_ = Wr, this.callbackCtx_ = or
        }
        return rr.prototype.observe = function(rr) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(rr instanceof nr(rr).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var Wr = this.observations_;
            Wr.has(rr) || (Wr.set(rr, new pr(rr)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, rr.prototype.unobserve = function(rr) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(rr instanceof nr(rr).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var Wr = this.observations_;
            Wr.has(rr) && (Wr.delete(rr), Wr.size || this.controller_.removeObserver(this))
          }
        }, rr.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, rr.prototype.gatherActive = function() {
          var rr = this;
          this.clearActive(), this.observations_.forEach((function(Wr) {
            Wr.isActive() && rr.activeObservations_.push(Wr)
          }))
        }, rr.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var rr = this.callbackCtx_,
              Wr = this.activeObservations_.map((function(rr) {
                return new Kr(rr.target, rr.broadcastRect())
              }));
            this.callback_.call(rr, Wr, rr), this.clearActive()
          }
        }, rr.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, rr.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, rr
      }(),
      lr = "undefined" !== typeof WeakMap ? new WeakMap : new mr,
      Qr = function rr(Wr) {
        if (!(this instanceof rr)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var or = gr.getInstance(),
          mr = new Lr(Wr, or, this);
        lr.set(this, mr)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(rr) {
      Qr.prototype[rr] = function() {
        var Wr;
        return (Wr = lr.get(this))[rr].apply(Wr, arguments)
      }
    }));
    const Fr = "undefined" !== typeof Vr.ResizeObserver ? Vr.ResizeObserver : Qr
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);