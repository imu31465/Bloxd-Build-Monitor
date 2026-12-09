export const id = 136;
export const ids = [136];
export const modules = {
  7335: (tt, pt, ht) => {
    function Lt(tt) {
      return Lt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, Lt(tt)
    }
    Object.defineProperty(pt, "__esModule", {
      value: !0
    }), pt.default = void 0;
    var Rt = mt(ht(1330)),
      At = function(tt, pt) {
        if (!pt && tt && tt.__esModule) return tt;
        if (null === tt || "object" !== Lt(tt) && "function" !== typeof tt) return {
          default: tt
        };
        var ht = kt(pt);
        if (ht && ht.has(tt)) return ht.get(tt);
        var Rt = {},
          At = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var bt in tt)
          if ("default" !== bt && Object.prototype.hasOwnProperty.call(tt, bt)) {
            var Ut = At ? Object.getOwnPropertyDescriptor(tt, bt) : null;
            Ut && (Ut.get || Ut.set) ? Object.defineProperty(Rt, bt, Ut) : Rt[bt] = tt[bt]
          } Rt.default = tt, ht && ht.set(tt, Rt);
        return Rt
      }(ht(64)),
      bt = mt(ht(7300)),
      Ut = mt(ht(7339)),
      Gt = ht(7343),
      et = ht(1504);

    function kt(tt) {
      if ("function" !== typeof WeakMap) return null;
      var pt = new WeakMap,
        ht = new WeakMap;
      return (kt = function(tt) {
        return tt ? ht : pt
      })(tt)
    }

    function mt(tt) {
      return tt && tt.__esModule ? tt : {
        default: tt
      }
    }

    function Tt(tt, pt) {
      var ht = "undefined" !== typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
      if (!ht) {
        if (Array.isArray(tt) || (ht = function(tt, pt) {
            if (!tt) return;
            if ("string" === typeof tt) return Ot(tt, pt);
            var ht = Object.prototype.toString.call(tt).slice(8, -1);
            "Object" === ht && tt.constructor && (ht = tt.constructor.name);
            if ("Map" === ht || "Set" === ht) return Array.from(tt);
            if ("Arguments" === ht || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(ht)) return Ot(tt, pt)
          }(tt)) || pt && tt && "number" === typeof tt.length) {
          ht && (tt = ht);
          var Lt = 0,
            Rt = function() {};
          return {
            s: Rt,
            n: function() {
              return Lt >= tt.length ? {
                done: !0
              } : {
                done: !1,
                value: tt[Lt++]
              }
            },
            e: function(tt) {
              throw tt
            },
            f: Rt
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var At, bt = !0,
        Ut = !1;
      return {
        s: function() {
          ht = ht.call(tt)
        },
        n: function() {
          var tt = ht.next();
          return bt = tt.done, tt
        },
        e: function(tt) {
          Ut = !0, At = tt
        },
        f: function() {
          try {
            bt || null == ht.return || ht.return()
          } finally {
            if (Ut) throw At
          }
        }
      }
    }

    function Ot(tt, pt) {
      (null == pt || pt > tt.length) && (pt = tt.length);
      for (var ht = 0, Lt = new Array(pt); ht < pt; ht++) Lt[ht] = tt[ht];
      return Lt
    }

    function rt(tt, pt) {
      for (var ht = 0; ht < pt.length; ht++) {
        var Lt = pt[ht];
        Lt.enumerable = Lt.enumerable || !1, Lt.configurable = !0, "value" in Lt && (Lt.writable = !0), Object.defineProperty(tt, Lt.key, Lt)
      }
    }

    function ft(tt, pt) {
      return ft = Object.setPrototypeOf || function(tt, pt) {
        return tt.__proto__ = pt, tt
      }, ft(tt, pt)
    }

    function Kt(tt) {
      var pt = function() {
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
        var ht, Rt = qt(tt);
        if (pt) {
          var At = qt(this).constructor;
          ht = Reflect.construct(Rt, arguments, At)
        } else ht = Rt.apply(this, arguments);
        return function(tt, pt) {
          if (pt && ("object" === Lt(pt) || "function" === typeof pt)) return pt;
          if (void 0 !== pt) throw new TypeError("Derived constructors may only return object or undefined");
          return it(tt)
        }(this, ht)
      }
    }

    function it(tt) {
      if (void 0 === tt) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return tt
    }

    function qt(tt) {
      return qt = Object.setPrototypeOf ? Object.getPrototypeOf : function(tt) {
        return tt.__proto__ || Object.getPrototypeOf(tt)
      }, qt(tt)
    }

    function ot(tt, pt, ht) {
      return pt in tt ? Object.defineProperty(tt, pt, {
        value: ht,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[pt] = ht, tt
    }
    var It = {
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
      Qt = function(tt) {
        ! function(tt, pt) {
          if ("function" !== typeof pt && null !== pt) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(tt, "prototype", {
            value: Object.create(pt && pt.prototype, {
              constructor: {
                value: tt,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), pt && ft(tt, pt)
        }(bt, tt);
        var pt, ht, Lt, At = Kt(bt);

        function bt(tt, pt) {
          var ht;
          return function(tt, pt) {
            if (!(tt instanceof pt)) throw new TypeError("Cannot call a class as a function")
          }(this, bt), ot(it(ht = At.call(this, tt, pt)), "handleFormat", (function(tt) {
            var pt = ht.props.format;
            return pt ? pt(tt) : tt
          })), ot(it(ht), "handleUpdate", (function() {
            if (ht.slider) {
              var tt = ht.props.orientation,
                pt = (0, Gt.capitalize)(It.orientation[tt].dimension),
                Lt = ht.slider["offset".concat(pt)],
                Rt = ht.handle["offset".concat(pt)];
              ht.setState({
                limit: Lt - Rt,
                grab: Rt / 2
              })
            }
          })), ot(it(ht), "handleStart", (function(tt) {
            var pt = ht.props.onChangeStart;
            document.addEventListener("mousemove", ht.handleDrag), document.addEventListener("mouseup", ht.handleEnd), ht.setState({
              active: !0
            }, (function() {
              pt && pt(tt)
            }))
          })), ot(it(ht), "handleDrag", (function(tt) {
            tt.stopPropagation();
            var pt = ht.props.onChange,
              Lt = tt.target,
              Rt = Lt.className,
              At = Lt.classList,
              bt = Lt.dataset;
            if (pt && "rangeslider__labels" !== Rt) {
              var Ut = ht.position(tt);
              At && At.contains("rangeslider__label-item") && bt.value && (Ut = parseFloat(bt.value)), pt && pt(Ut, tt)
            }
          })), ot(it(ht), "handleEnd", (function(tt) {
            var pt = ht.props.onChangeComplete;
            ht.setState({
              active: !1
            }, (function() {
              pt && pt(tt)
            })), document.removeEventListener("mousemove", ht.handleDrag), document.removeEventListener("mouseup", ht.handleEnd)
          })), ot(it(ht), "handleKeyDown", (function(tt) {
            tt.preventDefault();
            var pt, Lt = tt.keyCode,
              Rt = ht.props,
              At = Rt.value,
              bt = Rt.min,
              Ut = Rt.max,
              Gt = Rt.step,
              et = Rt.onChange;
            switch (Lt) {
              case 38:
              case 39:
                pt = At + Gt > Ut ? Ut : At + Gt, et && et(pt, tt);
                break;
              case 37:
              case 40:
                pt = At - Gt < bt ? bt : At - Gt, et && et(pt, tt)
            }
          })), ot(it(ht), "getPositionFromValue", (function(tt) {
            var pt = ht.state.limit,
              Lt = ht.props,
              Rt = Lt.min,
              At = (tt - Rt) / (Lt.max - Rt);
            return Math.round(At * pt)
          })), ot(it(ht), "getValueFromPosition", (function(tt) {
            var pt = ht.state.limit,
              Lt = ht.props,
              Rt = Lt.orientation,
              At = Lt.min,
              bt = Lt.max,
              Ut = Lt.step,
              et = (0, Gt.clamp)(tt, 0, pt) / (pt || 1),
              kt = Ut * Math.round(et * (bt - At) / Ut),
              mt = "horizontal" === Rt ? kt + At : bt - kt;
            return (0, Gt.clamp)(mt, At, bt)
          })), ot(it(ht), "position", (function(tt) {
            var pt = ht.state.grab,
              Lt = ht.props,
              Rt = Lt.orientation,
              At = Lt.reverse,
              bt = ht.slider,
              Ut = It.orientation[Rt].coordinate,
              et = At ? It.orientation[Rt].reverseDirection : It.orientation[Rt].direction,
              kt = "client".concat((0, Gt.capitalize)(Ut)),
              mt = tt.touches ? tt.touches[0][kt] : tt[kt],
              Tt = bt.getBoundingClientRect()[et],
              Ot = At ? Tt - mt - pt : mt - Tt - pt;
            return ht.getValueFromPosition(Ot)
          })), ot(it(ht), "coordinates", (function(tt) {
            var pt = ht.state,
              Lt = pt.limit,
              Rt = pt.grab,
              At = ht.props.orientation,
              bt = ht.getValueFromPosition(tt),
              Ut = ht.getPositionFromValue(bt),
              Gt = "horizontal" === At ? Ut + Rt : Ut;
            return {
              fill: "horizontal" === At ? Gt : Lt - Gt,
              handle: Gt,
              label: Gt
            }
          })), ot(it(ht), "renderLabels", (function(tt) {
            return (0, et.jsx)("ul", {
              ref: function(tt) {
                ht.labels = tt
              },
              className: (0, Rt.default)("rangeslider__labels"),
              children: tt
            })
          })), ht.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, ht
        }
        return pt = bt, (ht = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new Ut.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var tt = this,
              pt = this.props,
              ht = pt.value,
              Lt = pt.orientation,
              At = pt.className,
              bt = pt.tooltip,
              Ut = pt.reverse,
              Gt = pt.labels,
              kt = pt.min,
              mt = pt.max,
              Ot = pt.handleLabel,
              rt = this.state.active,
              ft = It.orientation[Lt].dimension,
              Kt = Ut ? It.orientation[Lt].reverseDirection : It.orientation[Lt].direction,
              it = this.getPositionFromValue(ht),
              qt = this.coordinates(it),
              Qt = ot({}, ft, "".concat(qt.fill, "px")),
              Yt = ot({}, Kt, "".concat(qt.handle, "px")),
              Bt = bt && rt,
              Dt = [],
              Mt = Object.keys(Gt);
            if (Mt.length > 0) {
              var Ct, jt = Tt(Mt = Mt.sort((function(tt, pt) {
                return Ut ? tt - pt : pt - tt
              })));
              try {
                for (jt.s(); !(Ct = jt.n()).done;) {
                  var lt = Ct.value,
                    Xt = this.getPositionFromValue(lt),
                    st = this.coordinates(Xt),
                    dt = ot({}, Kt, "".concat(st.label, "px"));
                  Dt.push((0, et.jsx)("li", {
                    className: (0, Rt.default)("rangeslider__label-item"),
                    "data-value": lt,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: dt,
                    children: this.props.labels[lt]
                  }, lt))
                }
              } catch (Wt) {
                jt.e(Wt)
              } finally {
                jt.f()
              }
            }
            return (0, et.jsxs)("div", {
              ref: function(pt) {
                tt.slider = pt
              },
              className: (0, Rt.default)("rangeslider", "rangeslider-".concat(Lt), {
                "rangeslider-reverse": Ut
              }, At),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": kt,
              "aria-valuemax": mt,
              "aria-valuenow": ht,
              "aria-orientation": Lt,
              children: [(0, et.jsx)("div", {
                className: "rangeslider__fill",
                style: Qt
              }), (0, et.jsxs)("div", {
                ref: function(pt) {
                  tt.handle = pt
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: Yt,
                tabIndex: 0,
                children: [Bt && (0, et.jsx)("div", {
                  ref: function(pt) {
                    tt.tooltip = pt
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, et.jsx)("span", {
                    children: this.handleFormat(ht)
                  })
                }), (0, et.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: Ot
                })]
              }), Gt && this.renderLabels(Dt)]
            })
          }
        }]) && rt(pt.prototype, ht), Lt && rt(pt, Lt), Object.defineProperty(pt, "prototype", {
          writable: !1
        }), bt
      }(At.Component);
    ot(Qt, "propTypes", {
      min: bt.default.number,
      max: bt.default.number,
      step: bt.default.number,
      value: bt.default.number,
      orientation: bt.default.string,
      tooltip: bt.default.bool,
      reverse: bt.default.bool,
      labels: bt.default.object,
      handleLabel: bt.default.string,
      format: bt.default.func,
      onChangeStart: bt.default.func,
      onChange: bt.default.func,
      onChangeComplete: bt.default.func
    }), ot(Qt, "defaultProps", {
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
    var Yt = Qt;
    pt.default = Yt
  },
  7332: (tt, pt, ht) => {
    var Lt;
    pt.b = void 0;
    var Rt = ((Lt = ht(7335)) && Lt.__esModule ? Lt : {
      default: Lt
    }).default;
    pt.b = Rt
  },
  7343: (tt, pt) => {
    Object.defineProperty(pt, "__esModule", {
      value: !0
    }), pt.capitalize = function(tt) {
      return tt.charAt(0).toUpperCase() + tt.substr(1)
    }, pt.clamp = function(tt, pt, ht) {
      return Math.min(Math.max(tt, pt), ht)
    }
  },
  7302: (tt, pt, ht) => {
    var Lt = ht(7307);

    function Rt() {}

    function At() {}
    At.resetWarningCache = Rt, tt.exports = function() {
      function tt(tt, pt, ht, Rt, At, bt) {
        if (bt !== Lt) {
          var Ut = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Ut.name = "Invariant Violation", Ut
        }
      }

      function pt() {
        return tt
      }
      tt.isRequired = tt;
      var ht = {
        array: tt,
        bigint: tt,
        bool: tt,
        func: tt,
        number: tt,
        object: tt,
        string: tt,
        symbol: tt,
        any: tt,
        arrayOf: pt,
        element: tt,
        elementType: tt,
        instanceOf: pt,
        node: tt,
        objectOf: pt,
        oneOf: pt,
        oneOfType: pt,
        shape: pt,
        exact: pt,
        checkPropTypes: At,
        resetWarningCache: Rt
      };
      return ht.PropTypes = ht, ht
    }
  },
  7300: (tt, pt, ht) => {
    tt.exports = ht(7302)()
  },
  7307: tt => {
    tt.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  7339: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => Dt
    });
    var Lt = function() {
        if ("undefined" !== typeof Map) return Map;

        function tt(tt, pt) {
          var ht = -1;
          return tt.some((function(tt, Lt) {
            return tt[0] === pt && (ht = Lt, !0)
          })), ht
        }
        return function() {
          function pt() {
            this.__entries__ = []
          }
          return Object.defineProperty(pt.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), pt.prototype.get = function(pt) {
            var ht = tt(this.__entries__, pt),
              Lt = this.__entries__[ht];
            return Lt && Lt[1]
          }, pt.prototype.set = function(pt, ht) {
            var Lt = tt(this.__entries__, pt);
            ~Lt ? this.__entries__[Lt][1] = ht : this.__entries__.push([pt, ht])
          }, pt.prototype.delete = function(pt) {
            var ht = this.__entries__,
              Lt = tt(ht, pt);
            ~Lt && ht.splice(Lt, 1)
          }, pt.prototype.has = function(pt) {
            return !!~tt(this.__entries__, pt)
          }, pt.prototype.clear = function() {
            this.__entries__.splice(0)
          }, pt.prototype.forEach = function(tt, pt) {
            void 0 === pt && (pt = null);
            for (var ht = 0, Lt = this.__entries__; ht < Lt.length; ht++) {
              var Rt = Lt[ht];
              tt.call(pt, Rt[1], Rt[0])
            }
          }, pt
        }()
      }(),
      Rt = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      At = "undefined" !== typeof ht.g && ht.g.Math === Math ? ht.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      bt = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(At) : function(tt) {
        return setTimeout((function() {
          return tt(Date.now())
        }), 1e3 / 60)
      };
    var Ut = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      Gt = "undefined" !== typeof MutationObserver,
      et = function() {
        function tt() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(tt, pt) {
            var ht = !1,
              Lt = !1,
              Rt = 0;

            function At() {
              ht && (ht = !1, tt()), Lt && Gt()
            }

            function Ut() {
              bt(At)
            }

            function Gt() {
              var tt = Date.now();
              if (ht) {
                if (tt - Rt < 2) return;
                Lt = !0
              } else ht = !0, Lt = !1, setTimeout(Ut, pt);
              Rt = tt
            }
            return Gt
          }(this.refresh.bind(this), 20)
        }
        return tt.prototype.addObserver = function(tt) {
          ~this.observers_.indexOf(tt) || this.observers_.push(tt), this.connected_ || this.connect_()
        }, tt.prototype.removeObserver = function(tt) {
          var pt = this.observers_,
            ht = pt.indexOf(tt);
          ~ht && pt.splice(ht, 1), !pt.length && this.connected_ && this.disconnect_()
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
          Rt && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), Gt ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, tt.prototype.disconnect_ = function() {
          Rt && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, tt.prototype.onTransitionEnd_ = function(tt) {
          var pt = tt.propertyName,
            ht = void 0 === pt ? "" : pt;
          Ut.some((function(tt) {
            return !!~ht.indexOf(tt)
          })) && this.refresh()
        }, tt.getInstance = function() {
          return this.instance_ || (this.instance_ = new tt), this.instance_
        }, tt.instance_ = null, tt
      }(),
      kt = function(tt, pt) {
        for (var ht = 0, Lt = Object.keys(pt); ht < Lt.length; ht++) {
          var Rt = Lt[ht];
          Object.defineProperty(tt, Rt, {
            value: pt[Rt],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return tt
      },
      mt = function(tt) {
        return tt && tt.ownerDocument && tt.ownerDocument.defaultView || At
      },
      Tt = qt(0, 0, 0, 0);

    function Ot(tt) {
      return parseFloat(tt) || 0
    }

    function rt(tt) {
      for (var pt = [], ht = 1; ht < arguments.length; ht++) pt[ht - 1] = arguments[ht];
      return pt.reduce((function(pt, ht) {
        return pt + Ot(tt["border-" + ht + "-width"])
      }), 0)
    }

    function ft(tt) {
      var pt = tt.clientWidth,
        ht = tt.clientHeight;
      if (!pt && !ht) return Tt;
      var Lt = mt(tt).getComputedStyle(tt),
        Rt = function(tt) {
          for (var pt = {}, ht = 0, Lt = ["top", "right", "bottom", "left"]; ht < Lt.length; ht++) {
            var Rt = Lt[ht],
              At = tt["padding-" + Rt];
            pt[Rt] = Ot(At)
          }
          return pt
        }(Lt),
        At = Rt.left + Rt.right,
        bt = Rt.top + Rt.bottom,
        Ut = Ot(Lt.width),
        Gt = Ot(Lt.height);
      if ("border-box" === Lt.boxSizing && (Math.round(Ut + At) !== pt && (Ut -= rt(Lt, "left", "right") + At), Math.round(Gt + bt) !== ht && (Gt -= rt(Lt, "top", "bottom") + bt)), ! function(tt) {
          return tt === mt(tt).document.documentElement
        }(tt)) {
        var et = Math.round(Ut + At) - pt,
          kt = Math.round(Gt + bt) - ht;
        1 !== Math.abs(et) && (Ut -= et), 1 !== Math.abs(kt) && (Gt -= kt)
      }
      return qt(Rt.left, Rt.top, Ut, Gt)
    }
    var Kt = "undefined" !== typeof SVGGraphicsElement ? function(tt) {
      return tt instanceof mt(tt).SVGGraphicsElement
    } : function(tt) {
      return tt instanceof mt(tt).SVGElement && "function" === typeof tt.getBBox
    };

    function it(tt) {
      return Rt ? Kt(tt) ? function(tt) {
        var pt = tt.getBBox();
        return qt(0, 0, pt.width, pt.height)
      }(tt) : ft(tt) : Tt
    }

    function qt(tt, pt, ht, Lt) {
      return {
        x: tt,
        y: pt,
        width: ht,
        height: Lt
      }
    }
    var ot = function() {
        function tt(tt) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = qt(0, 0, 0, 0), this.target = tt
        }
        return tt.prototype.isActive = function() {
          var tt = it(this.target);
          return this.contentRect_ = tt, tt.width !== this.broadcastWidth || tt.height !== this.broadcastHeight
        }, tt.prototype.broadcastRect = function() {
          var tt = this.contentRect_;
          return this.broadcastWidth = tt.width, this.broadcastHeight = tt.height, tt
        }, tt
      }(),
      It = function(tt, pt) {
        var ht = function(tt) {
          var pt = tt.x,
            ht = tt.y,
            Lt = tt.width,
            Rt = tt.height,
            At = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            bt = Object.create(At.prototype);
          return kt(bt, {
            x: pt,
            y: ht,
            width: Lt,
            height: Rt,
            top: ht,
            right: pt + Lt,
            bottom: Rt + ht,
            left: pt
          }), bt
        }(pt);
        kt(this, {
          target: tt,
          contentRect: ht
        })
      },
      Qt = function() {
        function tt(tt, pt, ht) {
          if (this.activeObservations_ = [], this.observations_ = new Lt, "function" !== typeof tt) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = tt, this.controller_ = pt, this.callbackCtx_ = ht
        }
        return tt.prototype.observe = function(tt) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(tt instanceof mt(tt).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var pt = this.observations_;
            pt.has(tt) || (pt.set(tt, new ot(tt)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, tt.prototype.unobserve = function(tt) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(tt instanceof mt(tt).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var pt = this.observations_;
            pt.has(tt) && (pt.delete(tt), pt.size || this.controller_.removeObserver(this))
          }
        }, tt.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, tt.prototype.gatherActive = function() {
          var tt = this;
          this.clearActive(), this.observations_.forEach((function(pt) {
            pt.isActive() && tt.activeObservations_.push(pt)
          }))
        }, tt.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var tt = this.callbackCtx_,
              pt = this.activeObservations_.map((function(tt) {
                return new It(tt.target, tt.broadcastRect())
              }));
            this.callback_.call(tt, pt, tt), this.clearActive()
          }
        }, tt.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, tt.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, tt
      }(),
      Yt = "undefined" !== typeof WeakMap ? new WeakMap : new Lt,
      Bt = function tt(pt) {
        if (!(this instanceof tt)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var ht = et.getInstance(),
          Lt = new Qt(pt, ht, this);
        Yt.set(this, Lt)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(tt) {
      Bt.prototype[tt] = function() {
        var pt;
        return (pt = Yt.get(this))[tt].apply(pt, arguments)
      }
    }));
    const Dt = "undefined" !== typeof At.ResizeObserver ? At.ResizeObserver : Bt
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);