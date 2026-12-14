export const id = 145;
export const ids = [145];
export const modules = {
  9098: (TT, wT, NT) => {
    function dT(TT) {
      return dT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, dT(TT)
    }
    Object.defineProperty(wT, "__esModule", {
      value: !0
    }), wT.default = void 0;
    var yT = hT(NT(1318)),
      rT = function(TT, wT) {
        if (!wT && TT && TT.__esModule) return TT;
        if (null === TT || "object" !== dT(TT) && "function" !== typeof TT) return {
          default: TT
        };
        var NT = VT(wT);
        if (NT && NT.has(TT)) return NT.get(TT);
        var yT = {},
          rT = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var xT in TT)
          if ("default" !== xT && Object.prototype.hasOwnProperty.call(TT, xT)) {
            var YT = rT ? Object.getOwnPropertyDescriptor(TT, xT) : null;
            YT && (YT.get || YT.set) ? Object.defineProperty(yT, xT, YT) : yT[xT] = TT[xT]
          } yT.default = TT, NT && NT.set(TT, yT);
        return yT
      }(NT(78)),
      xT = hT(NT(7422)),
      YT = hT(NT(9107)),
      GT = NT(9110),
      oT = NT(1513);

    function VT(TT) {
      if ("function" !== typeof WeakMap) return null;
      var wT = new WeakMap,
        NT = new WeakMap;
      return (VT = function(TT) {
        return TT ? NT : wT
      })(TT)
    }

    function hT(TT) {
      return TT && TT.__esModule ? TT : {
        default: TT
      }
    }

    function mT(TT, wT) {
      var NT = "undefined" !== typeof Symbol && TT[Symbol.iterator] || TT["@@iterator"];
      if (!NT) {
        if (Array.isArray(TT) || (NT = function(TT, wT) {
            if (!TT) return;
            if ("string" === typeof TT) return WT(TT, wT);
            var NT = Object.prototype.toString.call(TT).slice(8, -1);
            "Object" === NT && TT.constructor && (NT = TT.constructor.name);
            if ("Map" === NT || "Set" === NT) return Array.from(TT);
            if ("Arguments" === NT || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(NT)) return WT(TT, wT)
          }(TT)) || wT && TT && "number" === typeof TT.length) {
          NT && (TT = NT);
          var dT = 0,
            yT = function() {};
          return {
            s: yT,
            n: function() {
              return dT >= TT.length ? {
                done: !0
              } : {
                done: !1,
                value: TT[dT++]
              }
            },
            e: function(TT) {
              throw TT
            },
            f: yT
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var rT, xT = !0,
        YT = !1;
      return {
        s: function() {
          NT = NT.call(TT)
        },
        n: function() {
          var TT = NT.next();
          return xT = TT.done, TT
        },
        e: function(TT) {
          YT = !0, rT = TT
        },
        f: function() {
          try {
            xT || null == NT.return || NT.return()
          } finally {
            if (YT) throw rT
          }
        }
      }
    }

    function WT(TT, wT) {
      (null == wT || wT > TT.length) && (wT = TT.length);
      for (var NT = 0, dT = new Array(wT); NT < wT; NT++) dT[NT] = TT[NT];
      return dT
    }

    function BT(TT, wT) {
      for (var NT = 0; NT < wT.length; NT++) {
        var dT = wT[NT];
        dT.enumerable = dT.enumerable || !1, dT.configurable = !0, "value" in dT && (dT.writable = !0), Object.defineProperty(TT, dT.key, dT)
      }
    }

    function FT(TT, wT) {
      return FT = Object.setPrototypeOf || function(TT, wT) {
        return TT.__proto__ = wT, TT
      }, FT(TT, wT)
    }

    function RT(TT) {
      var wT = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (TT) {
          return !1
        }
      }();
      return function() {
        var NT, yT = AT(TT);
        if (wT) {
          var rT = AT(this).constructor;
          NT = Reflect.construct(yT, arguments, rT)
        } else NT = yT.apply(this, arguments);
        return function(TT, wT) {
          if (wT && ("object" === dT(wT) || "function" === typeof wT)) return wT;
          if (void 0 !== wT) throw new TypeError("Derived constructors may only return object or undefined");
          return ST(TT)
        }(this, NT)
      }
    }

    function ST(TT) {
      if (void 0 === TT) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return TT
    }

    function AT(TT) {
      return AT = Object.setPrototypeOf ? Object.getPrototypeOf : function(TT) {
        return TT.__proto__ || Object.getPrototypeOf(TT)
      }, AT(TT)
    }

    function DT(TT, wT, NT) {
      return wT in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }
    var MT = {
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
      uT = function(TT) {
        ! function(TT, wT) {
          if ("function" !== typeof wT && null !== wT) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(TT, "prototype", {
            value: Object.create(wT && wT.prototype, {
              constructor: {
                value: TT,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), wT && FT(TT, wT)
        }(xT, TT);
        var wT, NT, dT, rT = RT(xT);

        function xT(TT, wT) {
          var NT;
          return function(TT, wT) {
            if (!(TT instanceof wT)) throw new TypeError("Cannot call a class as a function")
          }(this, xT), DT(ST(NT = rT.call(this, TT, wT)), "handleFormat", (function(TT) {
            var wT = NT.props.format;
            return wT ? wT(TT) : TT
          })), DT(ST(NT), "handleUpdate", (function() {
            if (NT.slider) {
              var TT = NT.props.orientation,
                wT = (0, GT.capitalize)(MT.orientation[TT].dimension),
                dT = NT.slider["offset".concat(wT)],
                yT = NT.handle["offset".concat(wT)];
              NT.setState({
                limit: dT - yT,
                grab: yT / 2
              })
            }
          })), DT(ST(NT), "handleStart", (function(TT) {
            var wT = NT.props.onChangeStart;
            document.addEventListener("mousemove", NT.handleDrag), document.addEventListener("mouseup", NT.handleEnd), NT.setState({
              active: !0
            }, (function() {
              wT && wT(TT)
            }))
          })), DT(ST(NT), "handleDrag", (function(TT) {
            TT.stopPropagation();
            var wT = NT.props.onChange,
              dT = TT.target,
              yT = dT.className,
              rT = dT.classList,
              xT = dT.dataset;
            if (wT && "rangeslider__labels" !== yT) {
              var YT = NT.position(TT);
              rT && rT.contains("rangeslider__label-item") && xT.value && (YT = parseFloat(xT.value)), wT && wT(YT, TT)
            }
          })), DT(ST(NT), "handleEnd", (function(TT) {
            var wT = NT.props.onChangeComplete;
            NT.setState({
              active: !1
            }, (function() {
              wT && wT(TT)
            })), document.removeEventListener("mousemove", NT.handleDrag), document.removeEventListener("mouseup", NT.handleEnd)
          })), DT(ST(NT), "handleKeyDown", (function(TT) {
            TT.preventDefault();
            var wT, dT = TT.keyCode,
              yT = NT.props,
              rT = yT.value,
              xT = yT.min,
              YT = yT.max,
              GT = yT.step,
              oT = yT.onChange;
            switch (dT) {
              case 38:
              case 39:
                wT = rT + GT > YT ? YT : rT + GT, oT && oT(wT, TT);
                break;
              case 37:
              case 40:
                wT = rT - GT < xT ? xT : rT - GT, oT && oT(wT, TT)
            }
          })), DT(ST(NT), "getPositionFromValue", (function(TT) {
            var wT = NT.state.limit,
              dT = NT.props,
              yT = dT.min,
              rT = (TT - yT) / (dT.max - yT);
            return Math.round(rT * wT)
          })), DT(ST(NT), "getValueFromPosition", (function(TT) {
            var wT = NT.state.limit,
              dT = NT.props,
              yT = dT.orientation,
              rT = dT.min,
              xT = dT.max,
              YT = dT.step,
              oT = (0, GT.clamp)(TT, 0, wT) / (wT || 1),
              VT = YT * Math.round(oT * (xT - rT) / YT),
              hT = "horizontal" === yT ? VT + rT : xT - VT;
            return (0, GT.clamp)(hT, rT, xT)
          })), DT(ST(NT), "position", (function(TT) {
            var wT = NT.state.grab,
              dT = NT.props,
              yT = dT.orientation,
              rT = dT.reverse,
              xT = NT.slider,
              YT = MT.orientation[yT].coordinate,
              oT = rT ? MT.orientation[yT].reverseDirection : MT.orientation[yT].direction,
              VT = "client".concat((0, GT.capitalize)(YT)),
              hT = TT.touches ? TT.touches[0][VT] : TT[VT],
              mT = xT.getBoundingClientRect()[oT],
              WT = rT ? mT - hT - wT : hT - mT - wT;
            return NT.getValueFromPosition(WT)
          })), DT(ST(NT), "coordinates", (function(TT) {
            var wT = NT.state,
              dT = wT.limit,
              yT = wT.grab,
              rT = NT.props.orientation,
              xT = NT.getValueFromPosition(TT),
              YT = NT.getPositionFromValue(xT),
              GT = "horizontal" === rT ? YT + yT : YT;
            return {
              fill: "horizontal" === rT ? GT : dT - GT,
              handle: GT,
              label: GT
            }
          })), DT(ST(NT), "renderLabels", (function(TT) {
            return (0, oT.jsx)("ul", {
              ref: function(TT) {
                NT.labels = TT
              },
              className: (0, yT.default)("rangeslider__labels"),
              children: TT
            })
          })), NT.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, NT
        }
        return wT = xT, (NT = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new YT.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var TT = this,
              wT = this.props,
              NT = wT.value,
              dT = wT.orientation,
              rT = wT.className,
              xT = wT.tooltip,
              YT = wT.reverse,
              GT = wT.labels,
              VT = wT.min,
              hT = wT.max,
              WT = wT.handleLabel,
              BT = this.state.active,
              FT = MT.orientation[dT].dimension,
              RT = YT ? MT.orientation[dT].reverseDirection : MT.orientation[dT].direction,
              ST = this.getPositionFromValue(NT),
              AT = this.coordinates(ST),
              uT = DT({}, FT, "".concat(AT.fill, "px")),
              fT = DT({}, RT, "".concat(AT.handle, "px")),
              kT = xT && BT,
              XT = [],
              UT = Object.keys(GT);
            if (UT.length > 0) {
              var lT, bT = mT(UT = UT.sort((function(TT, wT) {
                return YT ? TT - wT : wT - TT
              })));
              try {
                for (bT.s(); !(lT = bT.n()).done;) {
                  var gT = lT.value,
                    eT = this.getPositionFromValue(gT),
                    LT = this.coordinates(eT),
                    ET = DT({}, RT, "".concat(LT.label, "px"));
                  XT.push((0, oT.jsx)("li", {
                    className: (0, yT.default)("rangeslider__label-item"),
                    "data-value": gT,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: ET,
                    children: this.props.labels[gT]
                  }, gT))
                }
              } catch (iT) {
                bT.e(iT)
              } finally {
                bT.f()
              }
            }
            return (0, oT.jsxs)("div", {
              ref: function(wT) {
                TT.slider = wT
              },
              className: (0, yT.default)("rangeslider", "rangeslider-".concat(dT), {
                "rangeslider-reverse": YT
              }, rT),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": VT,
              "aria-valuemax": hT,
              "aria-valuenow": NT,
              "aria-orientation": dT,
              children: [(0, oT.jsx)("div", {
                className: "rangeslider__fill",
                style: uT
              }), (0, oT.jsxs)("div", {
                ref: function(wT) {
                  TT.handle = wT
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: fT,
                tabIndex: 0,
                children: [kT && (0, oT.jsx)("div", {
                  ref: function(wT) {
                    TT.tooltip = wT
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, oT.jsx)("span", {
                    children: this.handleFormat(NT)
                  })
                }), (0, oT.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: WT
                })]
              }), GT && this.renderLabels(XT)]
            })
          }
        }]) && BT(wT.prototype, NT), dT && BT(wT, dT), Object.defineProperty(wT, "prototype", {
          writable: !1
        }), xT
      }(rT.Component);
    DT(uT, "propTypes", {
      min: xT.default.number,
      max: xT.default.number,
      step: xT.default.number,
      value: xT.default.number,
      orientation: xT.default.string,
      tooltip: xT.default.bool,
      reverse: xT.default.bool,
      labels: xT.default.object,
      handleLabel: xT.default.string,
      format: xT.default.func,
      onChangeStart: xT.default.func,
      onChange: xT.default.func,
      onChangeComplete: xT.default.func
    }), DT(uT, "defaultProps", {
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
    var fT = uT;
    wT.default = fT
  },
  9095: (TT, wT, NT) => {
    var dT;
    wT.d = void 0;
    var yT = ((dT = NT(9098)) && dT.__esModule ? dT : {
      default: dT
    }).default;
    wT.d = yT
  },
  9110: (TT, wT) => {
    Object.defineProperty(wT, "__esModule", {
      value: !0
    }), wT.capitalize = function(TT) {
      return TT.charAt(0).toUpperCase() + TT.substr(1)
    }, wT.clamp = function(TT, wT, NT) {
      return Math.min(Math.max(TT, wT), NT)
    }
  },
  7431: (TT, wT, NT) => {
    var dT = NT(7440);

    function yT() {}

    function rT() {}
    rT.resetWarningCache = yT, TT.exports = function() {
      function TT(TT, wT, NT, yT, rT, xT) {
        if (xT !== dT) {
          var YT = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw YT.name = "Invariant Violation", YT
        }
      }

      function wT() {
        return TT
      }
      TT.isRequired = TT;
      var NT = {
        array: TT,
        bigint: TT,
        bool: TT,
        func: TT,
        number: TT,
        object: TT,
        string: TT,
        symbol: TT,
        any: TT,
        arrayOf: wT,
        element: TT,
        elementType: TT,
        instanceOf: wT,
        node: TT,
        objectOf: wT,
        oneOf: wT,
        oneOfType: wT,
        shape: wT,
        exact: wT,
        checkPropTypes: rT,
        resetWarningCache: yT
      };
      return NT.PropTypes = NT, NT
    }
  },
  7422: (TT, wT, NT) => {
    TT.exports = NT(7431)()
  },
  7440: TT => {
    TT.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9107: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => XT
    });
    var dT = function() {
        if ("undefined" !== typeof Map) return Map;

        function TT(TT, wT) {
          var NT = -1;
          return TT.some((function(TT, dT) {
            return TT[0] === wT && (NT = dT, !0)
          })), NT
        }
        return function() {
          function wT() {
            this.__entries__ = []
          }
          return Object.defineProperty(wT.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), wT.prototype.get = function(wT) {
            var NT = TT(this.__entries__, wT),
              dT = this.__entries__[NT];
            return dT && dT[1]
          }, wT.prototype.set = function(wT, NT) {
            var dT = TT(this.__entries__, wT);
            ~dT ? this.__entries__[dT][1] = NT : this.__entries__.push([wT, NT])
          }, wT.prototype.delete = function(wT) {
            var NT = this.__entries__,
              dT = TT(NT, wT);
            ~dT && NT.splice(dT, 1)
          }, wT.prototype.has = function(wT) {
            return !!~TT(this.__entries__, wT)
          }, wT.prototype.clear = function() {
            this.__entries__.splice(0)
          }, wT.prototype.forEach = function(TT, wT) {
            void 0 === wT && (wT = null);
            for (var NT = 0, dT = this.__entries__; NT < dT.length; NT++) {
              var yT = dT[NT];
              TT.call(wT, yT[1], yT[0])
            }
          }, wT
        }()
      }(),
      yT = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      rT = "undefined" !== typeof NT.g && NT.g.Math === Math ? NT.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      xT = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(rT) : function(TT) {
        return setTimeout((function() {
          return TT(Date.now())
        }), 1e3 / 60)
      };
    var YT = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      GT = "undefined" !== typeof MutationObserver,
      oT = function() {
        function TT() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(TT, wT) {
            var NT = !1,
              dT = !1,
              yT = 0;

            function rT() {
              NT && (NT = !1, TT()), dT && GT()
            }

            function YT() {
              xT(rT)
            }

            function GT() {
              var TT = Date.now();
              if (NT) {
                if (TT - yT < 2) return;
                dT = !0
              } else NT = !0, dT = !1, setTimeout(YT, wT);
              yT = TT
            }
            return GT
          }(this.refresh.bind(this), 20)
        }
        return TT.prototype.addObserver = function(TT) {
          ~this.observers_.indexOf(TT) || this.observers_.push(TT), this.connected_ || this.connect_()
        }, TT.prototype.removeObserver = function(TT) {
          var wT = this.observers_,
            NT = wT.indexOf(TT);
          ~NT && wT.splice(NT, 1), !wT.length && this.connected_ && this.disconnect_()
        }, TT.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, TT.prototype.updateObservers_ = function() {
          var TT = this.observers_.filter((function(TT) {
            return TT.gatherActive(), TT.hasActive()
          }));
          return TT.forEach((function(TT) {
            return TT.broadcastActive()
          })), TT.length > 0
        }, TT.prototype.connect_ = function() {
          yT && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), GT ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, TT.prototype.disconnect_ = function() {
          yT && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, TT.prototype.onTransitionEnd_ = function(TT) {
          var wT = TT.propertyName,
            NT = void 0 === wT ? "" : wT;
          YT.some((function(TT) {
            return !!~NT.indexOf(TT)
          })) && this.refresh()
        }, TT.getInstance = function() {
          return this.instance_ || (this.instance_ = new TT), this.instance_
        }, TT.instance_ = null, TT
      }(),
      VT = function(TT, wT) {
        for (var NT = 0, dT = Object.keys(wT); NT < dT.length; NT++) {
          var yT = dT[NT];
          Object.defineProperty(TT, yT, {
            value: wT[yT],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return TT
      },
      hT = function(TT) {
        return TT && TT.ownerDocument && TT.ownerDocument.defaultView || rT
      },
      mT = AT(0, 0, 0, 0);

    function WT(TT) {
      return parseFloat(TT) || 0
    }

    function BT(TT) {
      for (var wT = [], NT = 1; NT < arguments.length; NT++) wT[NT - 1] = arguments[NT];
      return wT.reduce((function(wT, NT) {
        return wT + WT(TT["border-" + NT + "-width"])
      }), 0)
    }

    function FT(TT) {
      var wT = TT.clientWidth,
        NT = TT.clientHeight;
      if (!wT && !NT) return mT;
      var dT = hT(TT).getComputedStyle(TT),
        yT = function(TT) {
          for (var wT = {}, NT = 0, dT = ["top", "right", "bottom", "left"]; NT < dT.length; NT++) {
            var yT = dT[NT],
              rT = TT["padding-" + yT];
            wT[yT] = WT(rT)
          }
          return wT
        }(dT),
        rT = yT.left + yT.right,
        xT = yT.top + yT.bottom,
        YT = WT(dT.width),
        GT = WT(dT.height);
      if ("border-box" === dT.boxSizing && (Math.round(YT + rT) !== wT && (YT -= BT(dT, "left", "right") + rT), Math.round(GT + xT) !== NT && (GT -= BT(dT, "top", "bottom") + xT)), ! function(TT) {
          return TT === hT(TT).document.documentElement
        }(TT)) {
        var oT = Math.round(YT + rT) - wT,
          VT = Math.round(GT + xT) - NT;
        1 !== Math.abs(oT) && (YT -= oT), 1 !== Math.abs(VT) && (GT -= VT)
      }
      return AT(yT.left, yT.top, YT, GT)
    }
    var RT = "undefined" !== typeof SVGGraphicsElement ? function(TT) {
      return TT instanceof hT(TT).SVGGraphicsElement
    } : function(TT) {
      return TT instanceof hT(TT).SVGElement && "function" === typeof TT.getBBox
    };

    function ST(TT) {
      return yT ? RT(TT) ? function(TT) {
        var wT = TT.getBBox();
        return AT(0, 0, wT.width, wT.height)
      }(TT) : FT(TT) : mT
    }

    function AT(TT, wT, NT, dT) {
      return {
        x: TT,
        y: wT,
        width: NT,
        height: dT
      }
    }
    var DT = function() {
        function TT(TT) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = AT(0, 0, 0, 0), this.target = TT
        }
        return TT.prototype.isActive = function() {
          var TT = ST(this.target);
          return this.contentRect_ = TT, TT.width !== this.broadcastWidth || TT.height !== this.broadcastHeight
        }, TT.prototype.broadcastRect = function() {
          var TT = this.contentRect_;
          return this.broadcastWidth = TT.width, this.broadcastHeight = TT.height, TT
        }, TT
      }(),
      MT = function(TT, wT) {
        var NT = function(TT) {
          var wT = TT.x,
            NT = TT.y,
            dT = TT.width,
            yT = TT.height,
            rT = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            xT = Object.create(rT.prototype);
          return VT(xT, {
            x: wT,
            y: NT,
            width: dT,
            height: yT,
            top: NT,
            right: wT + dT,
            bottom: yT + NT,
            left: wT
          }), xT
        }(wT);
        VT(this, {
          target: TT,
          contentRect: NT
        })
      },
      uT = function() {
        function TT(TT, wT, NT) {
          if (this.activeObservations_ = [], this.observations_ = new dT, "function" !== typeof TT) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = TT, this.controller_ = wT, this.callbackCtx_ = NT
        }
        return TT.prototype.observe = function(TT) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(TT instanceof hT(TT).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var wT = this.observations_;
            wT.has(TT) || (wT.set(TT, new DT(TT)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, TT.prototype.unobserve = function(TT) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(TT instanceof hT(TT).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var wT = this.observations_;
            wT.has(TT) && (wT.delete(TT), wT.size || this.controller_.removeObserver(this))
          }
        }, TT.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, TT.prototype.gatherActive = function() {
          var TT = this;
          this.clearActive(), this.observations_.forEach((function(wT) {
            wT.isActive() && TT.activeObservations_.push(wT)
          }))
        }, TT.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var TT = this.callbackCtx_,
              wT = this.activeObservations_.map((function(TT) {
                return new MT(TT.target, TT.broadcastRect())
              }));
            this.callback_.call(TT, wT, TT), this.clearActive()
          }
        }, TT.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, TT.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, TT
      }(),
      fT = "undefined" !== typeof WeakMap ? new WeakMap : new dT,
      kT = function TT(wT) {
        if (!(this instanceof TT)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var NT = oT.getInstance(),
          dT = new uT(wT, NT, this);
        fT.set(this, dT)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(TT) {
      kT.prototype[TT] = function() {
        var wT;
        return (wT = fT.get(this))[TT].apply(wT, arguments)
      }
    }));
    const XT = "undefined" !== typeof rT.ResizeObserver ? rT.ResizeObserver : kT
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);