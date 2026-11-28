export const id = 129;
export const ids = [129];
export const modules = {
  5935: (tt, jt, bt) => {
    function dt(tt) {
      return dt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, dt(tt)
    }
    Object.defineProperty(jt, "__esModule", {
      value: !0
    }), jt.default = void 0;
    var qt = Vt(bt(1116)),
      Kt = function(tt, jt) {
        if (!jt && tt && tt.__esModule) return tt;
        if (null === tt || "object" !== dt(tt) && "function" !== typeof tt) return {
          default: tt
        };
        var bt = Jt(jt);
        if (bt && bt.has(tt)) return bt.get(tt);
        var qt = {},
          Kt = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var Wt in tt)
          if ("default" !== Wt && Object.prototype.hasOwnProperty.call(tt, Wt)) {
            var Dt = Kt ? Object.getOwnPropertyDescriptor(tt, Wt) : null;
            Dt && (Dt.get || Dt.set) ? Object.defineProperty(qt, Wt, Dt) : qt[Wt] = tt[Wt]
          } qt.default = tt, bt && bt.set(tt, qt);
        return qt
      }(bt(44)),
      Wt = Vt(bt(5896)),
      Dt = Vt(bt(5942)),
      Qt = bt(5946),
      Ct = bt(1317);

    function Jt(tt) {
      if ("function" !== typeof WeakMap) return null;
      var jt = new WeakMap,
        bt = new WeakMap;
      return (Jt = function(tt) {
        return tt ? bt : jt
      })(tt)
    }

    function Vt(tt) {
      return tt && tt.__esModule ? tt : {
        default: tt
      }
    }

    function pt(tt, jt) {
      var bt = "undefined" !== typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
      if (!bt) {
        if (Array.isArray(tt) || (bt = function(tt, jt) {
            if (!tt) return;
            if ("string" === typeof tt) return It(tt, jt);
            var bt = Object.prototype.toString.call(tt).slice(8, -1);
            "Object" === bt && tt.constructor && (bt = tt.constructor.name);
            if ("Map" === bt || "Set" === bt) return Array.from(tt);
            if ("Arguments" === bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(bt)) return It(tt, jt)
          }(tt)) || jt && tt && "number" === typeof tt.length) {
          bt && (tt = bt);
          var dt = 0,
            qt = function() {};
          return {
            s: qt,
            n: function() {
              return dt >= tt.length ? {
                done: !0
              } : {
                done: !1,
                value: tt[dt++]
              }
            },
            e: function(tt) {
              throw tt
            },
            f: qt
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Kt, Wt = !0,
        Dt = !1;
      return {
        s: function() {
          bt = bt.call(tt)
        },
        n: function() {
          var tt = bt.next();
          return Wt = tt.done, tt
        },
        e: function(tt) {
          Dt = !0, Kt = tt
        },
        f: function() {
          try {
            Wt || null == bt.return || bt.return()
          } finally {
            if (Dt) throw Kt
          }
        }
      }
    }

    function It(tt, jt) {
      (null == jt || jt > tt.length) && (jt = tt.length);
      for (var bt = 0, dt = new Array(jt); bt < jt; bt++) dt[bt] = tt[bt];
      return dt
    }

    function Tt(tt, jt) {
      for (var bt = 0; bt < jt.length; bt++) {
        var dt = jt[bt];
        dt.enumerable = dt.enumerable || !1, dt.configurable = !0, "value" in dt && (dt.writable = !0), Object.defineProperty(tt, dt.key, dt)
      }
    }

    function nt(tt, jt) {
      return nt = Object.setPrototypeOf || function(tt, jt) {
        return tt.__proto__ = jt, tt
      }, nt(tt, jt)
    }

    function ot(tt) {
      var jt = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (tt) {
          return !1
        }
      }();
      return function() {
        var bt, qt = it(tt);
        if (jt) {
          var Kt = it(this).constructor;
          bt = Reflect.construct(qt, arguments, Kt)
        } else bt = qt.apply(this, arguments);
        return function(tt, jt) {
          if (jt && ("object" === dt(jt) || "function" === typeof jt)) return jt;
          if (void 0 !== jt) throw new TypeError("Derived constructors may only return object or undefined");
          return rt(tt)
        }(this, bt)
      }
    }

    function rt(tt) {
      if (void 0 === tt) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return tt
    }

    function it(tt) {
      return it = Object.setPrototypeOf ? Object.getPrototypeOf : function(tt) {
        return tt.__proto__ || Object.getPrototypeOf(tt)
      }, it(tt)
    }

    function Rt(tt, jt, bt) {
      return jt in tt ? Object.defineProperty(tt, jt, {
        value: bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[jt] = bt, tt
    }
    var zt = {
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
      lt = function(tt) {
        ! function(tt, jt) {
          if ("function" !== typeof jt && null !== jt) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(tt, "prototype", {
            value: Object.create(jt && jt.prototype, {
              constructor: {
                value: tt,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), jt && nt(tt, jt)
        }(Wt, tt);
        var jt, bt, dt, Kt = ot(Wt);

        function Wt(tt, jt) {
          var bt;
          return function(tt, jt) {
            if (!(tt instanceof jt)) throw new TypeError("Cannot call a class as a function")
          }(this, Wt), Rt(rt(bt = Kt.call(this, tt, jt)), "handleFormat", (function(tt) {
            var jt = bt.props.format;
            return jt ? jt(tt) : tt
          })), Rt(rt(bt), "handleUpdate", (function() {
            if (bt.slider) {
              var tt = bt.props.orientation,
                jt = (0, Qt.capitalize)(zt.orientation[tt].dimension),
                dt = bt.slider["offset".concat(jt)],
                qt = bt.handle["offset".concat(jt)];
              bt.setState({
                limit: dt - qt,
                grab: qt / 2
              })
            }
          })), Rt(rt(bt), "handleStart", (function(tt) {
            var jt = bt.props.onChangeStart;
            document.addEventListener("mousemove", bt.handleDrag), document.addEventListener("mouseup", bt.handleEnd), bt.setState({
              active: !0
            }, (function() {
              jt && jt(tt)
            }))
          })), Rt(rt(bt), "handleDrag", (function(tt) {
            tt.stopPropagation();
            var jt = bt.props.onChange,
              dt = tt.target,
              qt = dt.className,
              Kt = dt.classList,
              Wt = dt.dataset;
            if (jt && "rangeslider__labels" !== qt) {
              var Dt = bt.position(tt);
              Kt && Kt.contains("rangeslider__label-item") && Wt.value && (Dt = parseFloat(Wt.value)), jt && jt(Dt, tt)
            }
          })), Rt(rt(bt), "handleEnd", (function(tt) {
            var jt = bt.props.onChangeComplete;
            bt.setState({
              active: !1
            }, (function() {
              jt && jt(tt)
            })), document.removeEventListener("mousemove", bt.handleDrag), document.removeEventListener("mouseup", bt.handleEnd)
          })), Rt(rt(bt), "handleKeyDown", (function(tt) {
            tt.preventDefault();
            var jt, dt = tt.keyCode,
              qt = bt.props,
              Kt = qt.value,
              Wt = qt.min,
              Dt = qt.max,
              Qt = qt.step,
              Ct = qt.onChange;
            switch (dt) {
              case 38:
              case 39:
                jt = Kt + Qt > Dt ? Dt : Kt + Qt, Ct && Ct(jt, tt);
                break;
              case 37:
              case 40:
                jt = Kt - Qt < Wt ? Wt : Kt - Qt, Ct && Ct(jt, tt)
            }
          })), Rt(rt(bt), "getPositionFromValue", (function(tt) {
            var jt = bt.state.limit,
              dt = bt.props,
              qt = dt.min,
              Kt = (tt - qt) / (dt.max - qt);
            return Math.round(Kt * jt)
          })), Rt(rt(bt), "getValueFromPosition", (function(tt) {
            var jt = bt.state.limit,
              dt = bt.props,
              qt = dt.orientation,
              Kt = dt.min,
              Wt = dt.max,
              Dt = dt.step,
              Ct = (0, Qt.clamp)(tt, 0, jt) / (jt || 1),
              Jt = Dt * Math.round(Ct * (Wt - Kt) / Dt),
              Vt = "horizontal" === qt ? Jt + Kt : Wt - Jt;
            return (0, Qt.clamp)(Vt, Kt, Wt)
          })), Rt(rt(bt), "position", (function(tt) {
            var jt = bt.state.grab,
              dt = bt.props,
              qt = dt.orientation,
              Kt = dt.reverse,
              Wt = bt.slider,
              Dt = zt.orientation[qt].coordinate,
              Ct = Kt ? zt.orientation[qt].reverseDirection : zt.orientation[qt].direction,
              Jt = "client".concat((0, Qt.capitalize)(Dt)),
              Vt = tt.touches ? tt.touches[0][Jt] : tt[Jt],
              pt = Wt.getBoundingClientRect()[Ct],
              It = Kt ? pt - Vt - jt : Vt - pt - jt;
            return bt.getValueFromPosition(It)
          })), Rt(rt(bt), "coordinates", (function(tt) {
            var jt = bt.state,
              dt = jt.limit,
              qt = jt.grab,
              Kt = bt.props.orientation,
              Wt = bt.getValueFromPosition(tt),
              Dt = bt.getPositionFromValue(Wt),
              Qt = "horizontal" === Kt ? Dt + qt : Dt;
            return {
              fill: "horizontal" === Kt ? Qt : dt - Qt,
              handle: Qt,
              label: Qt
            }
          })), Rt(rt(bt), "renderLabels", (function(tt) {
            return (0, Ct.jsx)("ul", {
              ref: function(tt) {
                bt.labels = tt
              },
              className: (0, qt.default)("rangeslider__labels"),
              children: tt
            })
          })), bt.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, bt
        }
        return jt = Wt, (bt = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new Dt.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var tt = this,
              jt = this.props,
              bt = jt.value,
              dt = jt.orientation,
              Kt = jt.className,
              Wt = jt.tooltip,
              Dt = jt.reverse,
              Qt = jt.labels,
              Jt = jt.min,
              Vt = jt.max,
              It = jt.handleLabel,
              Tt = this.state.active,
              nt = zt.orientation[dt].dimension,
              ot = Dt ? zt.orientation[dt].reverseDirection : zt.orientation[dt].direction,
              rt = this.getPositionFromValue(bt),
              it = this.coordinates(rt),
              lt = Rt({}, nt, "".concat(it.fill, "px")),
              Bt = Rt({}, ot, "".concat(it.handle, "px")),
              Yt = Wt && Tt,
              Nt = [],
              vt = Object.keys(Qt);
            if (vt.length > 0) {
              var Ot, St = pt(vt = vt.sort((function(tt, jt) {
                return Dt ? tt - jt : jt - tt
              })));
              try {
                for (St.s(); !(Ot = St.n()).done;) {
                  var Mt = Ot.value,
                    Ht = this.getPositionFromValue(Mt),
                    ct = this.coordinates(Ht),
                    st = Rt({}, ot, "".concat(ct.label, "px"));
                  Nt.push((0, Ct.jsx)("li", {
                    className: (0, qt.default)("rangeslider__label-item"),
                    "data-value": Mt,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: st,
                    children: this.props.labels[Mt]
                  }, Mt))
                }
              } catch (mt) {
                St.e(mt)
              } finally {
                St.f()
              }
            }
            return (0, Ct.jsxs)("div", {
              ref: function(jt) {
                tt.slider = jt
              },
              className: (0, qt.default)("rangeslider", "rangeslider-".concat(dt), {
                "rangeslider-reverse": Dt
              }, Kt),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": Jt,
              "aria-valuemax": Vt,
              "aria-valuenow": bt,
              "aria-orientation": dt,
              children: [(0, Ct.jsx)("div", {
                className: "rangeslider__fill",
                style: lt
              }), (0, Ct.jsxs)("div", {
                ref: function(jt) {
                  tt.handle = jt
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: Bt,
                tabIndex: 0,
                children: [Yt && (0, Ct.jsx)("div", {
                  ref: function(jt) {
                    tt.tooltip = jt
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, Ct.jsx)("span", {
                    children: this.handleFormat(bt)
                  })
                }), (0, Ct.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: It
                })]
              }), Qt && this.renderLabels(Nt)]
            })
          }
        }]) && Tt(jt.prototype, bt), dt && Tt(jt, dt), Object.defineProperty(jt, "prototype", {
          writable: !1
        }), Wt
      }(Kt.Component);
    Rt(lt, "propTypes", {
      min: Wt.default.number,
      max: Wt.default.number,
      step: Wt.default.number,
      value: Wt.default.number,
      orientation: Wt.default.string,
      tooltip: Wt.default.bool,
      reverse: Wt.default.bool,
      labels: Wt.default.object,
      handleLabel: Wt.default.string,
      format: Wt.default.func,
      onChangeStart: Wt.default.func,
      onChange: Wt.default.func,
      onChangeComplete: Wt.default.func
    }), Rt(lt, "defaultProps", {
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
    var Bt = lt;
    jt.default = Bt
  },
  5927: (tt, jt, bt) => {
    var dt;
    jt.d = void 0;
    var qt = ((dt = bt(5935)) && dt.__esModule ? dt : {
      default: dt
    }).default;
    jt.d = qt
  },
  5946: (tt, jt) => {
    Object.defineProperty(jt, "__esModule", {
      value: !0
    }), jt.capitalize = function(tt) {
      return tt.charAt(0).toUpperCase() + tt.substr(1)
    }, jt.clamp = function(tt, jt, bt) {
      return Math.min(Math.max(tt, jt), bt)
    }
  },
  5902: (tt, jt, bt) => {
    var dt = bt(5906);

    function qt() {}

    function Kt() {}
    Kt.resetWarningCache = qt, tt.exports = function() {
      function tt(tt, jt, bt, qt, Kt, Wt) {
        if (Wt !== dt) {
          var Dt = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Dt.name = "Invariant Violation", Dt
        }
      }

      function jt() {
        return tt
      }
      tt.isRequired = tt;
      var bt = {
        array: tt,
        bigint: tt,
        bool: tt,
        func: tt,
        number: tt,
        object: tt,
        string: tt,
        symbol: tt,
        any: tt,
        arrayOf: jt,
        element: tt,
        elementType: tt,
        instanceOf: jt,
        node: tt,
        objectOf: jt,
        oneOf: jt,
        oneOfType: jt,
        shape: jt,
        exact: jt,
        checkPropTypes: Kt,
        resetWarningCache: qt
      };
      return bt.PropTypes = bt, bt
    }
  },
  5896: (tt, jt, bt) => {
    tt.exports = bt(5902)()
  },
  5906: tt => {
    tt.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  5942: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => Nt
    });
    var dt = function() {
        if ("undefined" !== typeof Map) return Map;

        function tt(tt, jt) {
          var bt = -1;
          return tt.some((function(tt, dt) {
            return tt[0] === jt && (bt = dt, !0)
          })), bt
        }
        return function() {
          function jt() {
            this.__entries__ = []
          }
          return Object.defineProperty(jt.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), jt.prototype.get = function(jt) {
            var bt = tt(this.__entries__, jt),
              dt = this.__entries__[bt];
            return dt && dt[1]
          }, jt.prototype.set = function(jt, bt) {
            var dt = tt(this.__entries__, jt);
            ~dt ? this.__entries__[dt][1] = bt : this.__entries__.push([jt, bt])
          }, jt.prototype.delete = function(jt) {
            var bt = this.__entries__,
              dt = tt(bt, jt);
            ~dt && bt.splice(dt, 1)
          }, jt.prototype.has = function(jt) {
            return !!~tt(this.__entries__, jt)
          }, jt.prototype.clear = function() {
            this.__entries__.splice(0)
          }, jt.prototype.forEach = function(tt, jt) {
            void 0 === jt && (jt = null);
            for (var bt = 0, dt = this.__entries__; bt < dt.length; bt++) {
              var qt = dt[bt];
              tt.call(jt, qt[1], qt[0])
            }
          }, jt
        }()
      }(),
      qt = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      Kt = "undefined" !== typeof bt.g && bt.g.Math === Math ? bt.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      Wt = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(Kt) : function(tt) {
        return setTimeout((function() {
          return tt(Date.now())
        }), 1e3 / 60)
      };
    var Dt = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      Qt = "undefined" !== typeof MutationObserver,
      Ct = function() {
        function tt() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(tt, jt) {
            var bt = !1,
              dt = !1,
              qt = 0;

            function Kt() {
              bt && (bt = !1, tt()), dt && Qt()
            }

            function Dt() {
              Wt(Kt)
            }

            function Qt() {
              var tt = Date.now();
              if (bt) {
                if (tt - qt < 2) return;
                dt = !0
              } else bt = !0, dt = !1, setTimeout(Dt, jt);
              qt = tt
            }
            return Qt
          }(this.refresh.bind(this), 20)
        }
        return tt.prototype.addObserver = function(tt) {
          ~this.observers_.indexOf(tt) || this.observers_.push(tt), this.connected_ || this.connect_()
        }, tt.prototype.removeObserver = function(tt) {
          var jt = this.observers_,
            bt = jt.indexOf(tt);
          ~bt && jt.splice(bt, 1), !jt.length && this.connected_ && this.disconnect_()
        }, tt.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, tt.prototype.updateObservers_ = function() {
          var tt = this.observers_.filter((function(tt) {
            return tt.gatherActive(), tt.hasActive()
          }));
          return tt.forEach((function(tt) {
            return tt.broadcastActive()
          })), tt.length > 0
        }, tt.prototype.connect_ = function() {
          qt && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), Qt ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, tt.prototype.disconnect_ = function() {
          qt && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, tt.prototype.onTransitionEnd_ = function(tt) {
          var jt = tt.propertyName,
            bt = void 0 === jt ? "" : jt;
          Dt.some((function(tt) {
            return !!~bt.indexOf(tt)
          })) && this.refresh()
        }, tt.getInstance = function() {
          return this.instance_ || (this.instance_ = new tt), this.instance_
        }, tt.instance_ = null, tt
      }(),
      Jt = function(tt, jt) {
        for (var bt = 0, dt = Object.keys(jt); bt < dt.length; bt++) {
          var qt = dt[bt];
          Object.defineProperty(tt, qt, {
            value: jt[qt],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return tt
      },
      Vt = function(tt) {
        return tt && tt.ownerDocument && tt.ownerDocument.defaultView || Kt
      },
      pt = it(0, 0, 0, 0);

    function It(tt) {
      return parseFloat(tt) || 0
    }

    function Tt(tt) {
      for (var jt = [], bt = 1; bt < arguments.length; bt++) jt[bt - 1] = arguments[bt];
      return jt.reduce((function(jt, bt) {
        return jt + It(tt["border-" + bt + "-width"])
      }), 0)
    }

    function nt(tt) {
      var jt = tt.clientWidth,
        bt = tt.clientHeight;
      if (!jt && !bt) return pt;
      var dt = Vt(tt).getComputedStyle(tt),
        qt = function(tt) {
          for (var jt = {}, bt = 0, dt = ["top", "right", "bottom", "left"]; bt < dt.length; bt++) {
            var qt = dt[bt],
              Kt = tt["padding-" + qt];
            jt[qt] = It(Kt)
          }
          return jt
        }(dt),
        Kt = qt.left + qt.right,
        Wt = qt.top + qt.bottom,
        Dt = It(dt.width),
        Qt = It(dt.height);
      if ("border-box" === dt.boxSizing && (Math.round(Dt + Kt) !== jt && (Dt -= Tt(dt, "left", "right") + Kt), Math.round(Qt + Wt) !== bt && (Qt -= Tt(dt, "top", "bottom") + Wt)), ! function(tt) {
          return tt === Vt(tt).document.documentElement
        }(tt)) {
        var Ct = Math.round(Dt + Kt) - jt,
          Jt = Math.round(Qt + Wt) - bt;
        1 !== Math.abs(Ct) && (Dt -= Ct), 1 !== Math.abs(Jt) && (Qt -= Jt)
      }
      return it(qt.left, qt.top, Dt, Qt)
    }
    var ot = "undefined" !== typeof SVGGraphicsElement ? function(tt) {
      return tt instanceof Vt(tt).SVGGraphicsElement
    } : function(tt) {
      return tt instanceof Vt(tt).SVGElement && "function" === typeof tt.getBBox
    };

    function rt(tt) {
      return qt ? ot(tt) ? function(tt) {
        var jt = tt.getBBox();
        return it(0, 0, jt.width, jt.height)
      }(tt) : nt(tt) : pt
    }

    function it(tt, jt, bt, dt) {
      return {
        x: tt,
        y: jt,
        width: bt,
        height: dt
      }
    }
    var Rt = function() {
        function tt(tt) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = it(0, 0, 0, 0), this.target = tt
        }
        return tt.prototype.isActive = function() {
          var tt = rt(this.target);
          return this.contentRect_ = tt, tt.width !== this.broadcastWidth || tt.height !== this.broadcastHeight
        }, tt.prototype.broadcastRect = function() {
          var tt = this.contentRect_;
          return this.broadcastWidth = tt.width, this.broadcastHeight = tt.height, tt
        }, tt
      }(),
      zt = function(tt, jt) {
        var bt = function(tt) {
          var jt = tt.x,
            bt = tt.y,
            dt = tt.width,
            qt = tt.height,
            Kt = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            Wt = Object.create(Kt.prototype);
          return Jt(Wt, {
            x: jt,
            y: bt,
            width: dt,
            height: qt,
            top: bt,
            right: jt + dt,
            bottom: qt + bt,
            left: jt
          }), Wt
        }(jt);
        Jt(this, {
          target: tt,
          contentRect: bt
        })
      },
      lt = function() {
        function tt(tt, jt, bt) {
          if (this.activeObservations_ = [], this.observations_ = new dt, "function" !== typeof tt) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = tt, this.controller_ = jt, this.callbackCtx_ = bt
        }
        return tt.prototype.observe = function(tt) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(tt instanceof Vt(tt).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var jt = this.observations_;
            jt.has(tt) || (jt.set(tt, new Rt(tt)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, tt.prototype.unobserve = function(tt) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(tt instanceof Vt(tt).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var jt = this.observations_;
            jt.has(tt) && (jt.delete(tt), jt.size || this.controller_.removeObserver(this))
          }
        }, tt.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, tt.prototype.gatherActive = function() {
          var tt = this;
          this.clearActive(), this.observations_.forEach((function(jt) {
            jt.isActive() && tt.activeObservations_.push(jt)
          }))
        }, tt.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var tt = this.callbackCtx_,
              jt = this.activeObservations_.map((function(tt) {
                return new zt(tt.target, tt.broadcastRect())
              }));
            this.callback_.call(tt, jt, tt), this.clearActive()
          }
        }, tt.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, tt.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, tt
      }(),
      Bt = "undefined" !== typeof WeakMap ? new WeakMap : new dt,
      Yt = function tt(jt) {
        if (!(this instanceof tt)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var bt = Ct.getInstance(),
          dt = new lt(jt, bt, this);
        Bt.set(this, dt)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(tt) {
      Yt.prototype[tt] = function() {
        var jt;
        return (jt = Bt.get(this))[tt].apply(jt, arguments)
      }
    }));
    const Nt = "undefined" !== typeof Kt.ResizeObserver ? Kt.ResizeObserver : Yt
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);