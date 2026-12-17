export const id = 161;
export const ids = [161];
export const modules = {
  10464: (UU, jU, eU) => {
    function nU(UU) {
      return nU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, nU(UU)
    }
    Object.defineProperty(jU, "__esModule", {
      value: !0
    }), jU.default = void 0;
    var FU = uU(eU(1406)),
      OU = function(UU, jU) {
        if (!jU && UU && UU.__esModule) return UU;
        if (null === UU || "object" !== nU(UU) && "function" !== typeof UU) return {
          default: UU
        };
        var eU = qU(jU);
        if (eU && eU.has(UU)) return eU.get(UU);
        var FU = {},
          OU = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var pU in UU)
          if ("default" !== pU && Object.prototype.hasOwnProperty.call(UU, pU)) {
            var KU = OU ? Object.getOwnPropertyDescriptor(UU, pU) : null;
            KU && (KU.get || KU.set) ? Object.defineProperty(FU, pU, KU) : FU[pU] = UU[pU]
          } FU.default = UU, eU && eU.set(UU, FU);
        return FU
      }(eU(70)),
      pU = uU(eU(8179)),
      KU = uU(eU(10468)),
      TU = eU(10475),
      wU = eU(1435);

    function qU(UU) {
      if ("function" !== typeof WeakMap) return null;
      var jU = new WeakMap,
        eU = new WeakMap;
      return (qU = function(UU) {
        return UU ? eU : jU
      })(UU)
    }

    function uU(UU) {
      return UU && UU.__esModule ? UU : {
        default: UU
      }
    }

    function AU(UU, jU) {
      var eU = "undefined" !== typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
      if (!eU) {
        if (Array.isArray(UU) || (eU = function(UU, jU) {
            if (!UU) return;
            if ("string" === typeof UU) return lU(UU, jU);
            var eU = Object.prototype.toString.call(UU).slice(8, -1);
            "Object" === eU && UU.constructor && (eU = UU.constructor.name);
            if ("Map" === eU || "Set" === eU) return Array.from(UU);
            if ("Arguments" === eU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eU)) return lU(UU, jU)
          }(UU)) || jU && UU && "number" === typeof UU.length) {
          eU && (UU = eU);
          var nU = 0,
            FU = function() {};
          return {
            s: FU,
            n: function() {
              return nU >= UU.length ? {
                done: !0
              } : {
                done: !1,
                value: UU[nU++]
              }
            },
            e: function(UU) {
              throw UU
            },
            f: FU
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var OU, pU = !0,
        KU = !1;
      return {
        s: function() {
          eU = eU.call(UU)
        },
        n: function() {
          var UU = eU.next();
          return pU = UU.done, UU
        },
        e: function(UU) {
          KU = !0, OU = UU
        },
        f: function() {
          try {
            pU || null == eU.return || eU.return()
          } finally {
            if (KU) throw OU
          }
        }
      }
    }

    function lU(UU, jU) {
      (null == jU || jU > UU.length) && (jU = UU.length);
      for (var eU = 0, nU = new Array(jU); eU < jU; eU++) nU[eU] = UU[eU];
      return nU
    }

    function JU(UU, jU) {
      for (var eU = 0; eU < jU.length; eU++) {
        var nU = jU[eU];
        nU.enumerable = nU.enumerable || !1, nU.configurable = !0, "value" in nU && (nU.writable = !0), Object.defineProperty(UU, nU.key, nU)
      }
    }

    function WU(UU, jU) {
      return WU = Object.setPrototypeOf || function(UU, jU) {
        return UU.__proto__ = jU, UU
      }, WU(UU, jU)
    }

    function aU(UU) {
      var jU = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (UU) {
          return !1
        }
      }();
      return function() {
        var eU, FU = fU(UU);
        if (jU) {
          var OU = fU(this).constructor;
          eU = Reflect.construct(FU, arguments, OU)
        } else eU = FU.apply(this, arguments);
        return function(UU, jU) {
          if (jU && ("object" === nU(jU) || "function" === typeof jU)) return jU;
          if (void 0 !== jU) throw new TypeError("Derived constructors may only return object or undefined");
          return zU(UU)
        }(this, eU)
      }
    }

    function zU(UU) {
      if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return UU
    }

    function fU(UU) {
      return fU = Object.setPrototypeOf ? Object.getPrototypeOf : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, fU(UU)
    }

    function tU(UU, jU, eU) {
      return jU in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }
    var HU = {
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
      DU = function(UU) {
        ! function(UU, jU) {
          if ("function" !== typeof jU && null !== jU) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(UU, "prototype", {
            value: Object.create(jU && jU.prototype, {
              constructor: {
                value: UU,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), jU && WU(UU, jU)
        }(pU, UU);
        var jU, eU, nU, OU = aU(pU);

        function pU(UU, jU) {
          var eU;
          return function(UU, jU) {
            if (!(UU instanceof jU)) throw new TypeError("Cannot call a class as a function")
          }(this, pU), tU(zU(eU = OU.call(this, UU, jU)), "handleFormat", (function(UU) {
            var jU = eU.props.format;
            return jU ? jU(UU) : UU
          })), tU(zU(eU), "handleUpdate", (function() {
            if (eU.slider) {
              var UU = eU.props.orientation,
                jU = (0, TU.capitalize)(HU.orientation[UU].dimension),
                nU = eU.slider["offset".concat(jU)],
                FU = eU.handle["offset".concat(jU)];
              eU.setState({
                limit: nU - FU,
                grab: FU / 2
              })
            }
          })), tU(zU(eU), "handleStart", (function(UU) {
            var jU = eU.props.onChangeStart;
            document.addEventListener("mousemove", eU.handleDrag), document.addEventListener("mouseup", eU.handleEnd), eU.setState({
              active: !0
            }, (function() {
              jU && jU(UU)
            }))
          })), tU(zU(eU), "handleDrag", (function(UU) {
            UU.stopPropagation();
            var jU = eU.props.onChange,
              nU = UU.target,
              FU = nU.className,
              OU = nU.classList,
              pU = nU.dataset;
            if (jU && "rangeslider__labels" !== FU) {
              var KU = eU.position(UU);
              OU && OU.contains("rangeslider__label-item") && pU.value && (KU = parseFloat(pU.value)), jU && jU(KU, UU)
            }
          })), tU(zU(eU), "handleEnd", (function(UU) {
            var jU = eU.props.onChangeComplete;
            eU.setState({
              active: !1
            }, (function() {
              jU && jU(UU)
            })), document.removeEventListener("mousemove", eU.handleDrag), document.removeEventListener("mouseup", eU.handleEnd)
          })), tU(zU(eU), "handleKeyDown", (function(UU) {
            UU.preventDefault();
            var jU, nU = UU.keyCode,
              FU = eU.props,
              OU = FU.value,
              pU = FU.min,
              KU = FU.max,
              TU = FU.step,
              wU = FU.onChange;
            switch (nU) {
              case 38:
              case 39:
                jU = OU + TU > KU ? KU : OU + TU, wU && wU(jU, UU);
                break;
              case 37:
              case 40:
                jU = OU - TU < pU ? pU : OU - TU, wU && wU(jU, UU)
            }
          })), tU(zU(eU), "getPositionFromValue", (function(UU) {
            var jU = eU.state.limit,
              nU = eU.props,
              FU = nU.min,
              OU = (UU - FU) / (nU.max - FU);
            return Math.round(OU * jU)
          })), tU(zU(eU), "getValueFromPosition", (function(UU) {
            var jU = eU.state.limit,
              nU = eU.props,
              FU = nU.orientation,
              OU = nU.min,
              pU = nU.max,
              KU = nU.step,
              wU = (0, TU.clamp)(UU, 0, jU) / (jU || 1),
              qU = KU * Math.round(wU * (pU - OU) / KU),
              uU = "horizontal" === FU ? qU + OU : pU - qU;
            return (0, TU.clamp)(uU, OU, pU)
          })), tU(zU(eU), "position", (function(UU) {
            var jU = eU.state.grab,
              nU = eU.props,
              FU = nU.orientation,
              OU = nU.reverse,
              pU = eU.slider,
              KU = HU.orientation[FU].coordinate,
              wU = OU ? HU.orientation[FU].reverseDirection : HU.orientation[FU].direction,
              qU = "client".concat((0, TU.capitalize)(KU)),
              uU = UU.touches ? UU.touches[0][qU] : UU[qU],
              AU = pU.getBoundingClientRect()[wU],
              lU = OU ? AU - uU - jU : uU - AU - jU;
            return eU.getValueFromPosition(lU)
          })), tU(zU(eU), "coordinates", (function(UU) {
            var jU = eU.state,
              nU = jU.limit,
              FU = jU.grab,
              OU = eU.props.orientation,
              pU = eU.getValueFromPosition(UU),
              KU = eU.getPositionFromValue(pU),
              TU = "horizontal" === OU ? KU + FU : KU;
            return {
              fill: "horizontal" === OU ? TU : nU - TU,
              handle: TU,
              label: TU
            }
          })), tU(zU(eU), "renderLabels", (function(UU) {
            return (0, wU.jsx)("ul", {
              ref: function(UU) {
                eU.labels = UU
              },
              className: (0, FU.default)("rangeslider__labels"),
              children: UU
            })
          })), eU.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, eU
        }
        return jU = pU, (eU = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new KU.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var UU = this,
              jU = this.props,
              eU = jU.value,
              nU = jU.orientation,
              OU = jU.className,
              pU = jU.tooltip,
              KU = jU.reverse,
              TU = jU.labels,
              qU = jU.min,
              uU = jU.max,
              lU = jU.handleLabel,
              JU = this.state.active,
              WU = HU.orientation[nU].dimension,
              aU = KU ? HU.orientation[nU].reverseDirection : HU.orientation[nU].direction,
              zU = this.getPositionFromValue(eU),
              fU = this.coordinates(zU),
              DU = tU({}, WU, "".concat(fU.fill, "px")),
              RU = tU({}, aU, "".concat(fU.handle, "px")),
              LU = pU && JU,
              SU = [],
              cU = Object.keys(TU);
            if (cU.length > 0) {
              var NU, XU = AU(cU = cU.sort((function(UU, jU) {
                return KU ? UU - jU : jU - UU
              })));
              try {
                for (XU.s(); !(NU = XU.n()).done;) {
                  var oU = NU.value,
                    EU = this.getPositionFromValue(oU),
                    BU = this.coordinates(EU),
                    ZU = tU({}, aU, "".concat(BU.label, "px"));
                  SU.push((0, wU.jsx)("li", {
                    className: (0, FU.default)("rangeslider__label-item"),
                    "data-value": oU,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: ZU,
                    children: this.props.labels[oU]
                  }, oU))
                }
              } catch (rU) {
                XU.e(rU)
              } finally {
                XU.f()
              }
            }
            return (0, wU.jsxs)("div", {
              ref: function(jU) {
                UU.slider = jU
              },
              className: (0, FU.default)("rangeslider", "rangeslider-".concat(nU), {
                "rangeslider-reverse": KU
              }, OU),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": qU,
              "aria-valuemax": uU,
              "aria-valuenow": eU,
              "aria-orientation": nU,
              children: [(0, wU.jsx)("div", {
                className: "rangeslider__fill",
                style: DU
              }), (0, wU.jsxs)("div", {
                ref: function(jU) {
                  UU.handle = jU
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: RU,
                tabIndex: 0,
                children: [LU && (0, wU.jsx)("div", {
                  ref: function(jU) {
                    UU.tooltip = jU
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, wU.jsx)("span", {
                    children: this.handleFormat(eU)
                  })
                }), (0, wU.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: lU
                })]
              }), TU && this.renderLabels(SU)]
            })
          }
        }]) && JU(jU.prototype, eU), nU && JU(jU, nU), Object.defineProperty(jU, "prototype", {
          writable: !1
        }), pU
      }(OU.Component);
    tU(DU, "propTypes", {
      min: pU.default.number,
      max: pU.default.number,
      step: pU.default.number,
      value: pU.default.number,
      orientation: pU.default.string,
      tooltip: pU.default.bool,
      reverse: pU.default.bool,
      labels: pU.default.object,
      handleLabel: pU.default.string,
      format: pU.default.func,
      onChangeStart: pU.default.func,
      onChange: pU.default.func,
      onChangeComplete: pU.default.func
    }), tU(DU, "defaultProps", {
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
    var RU = DU;
    jU.default = RU
  },
  10456: (UU, jU, eU) => {
    var nU;
    jU.d = void 0;
    var FU = ((nU = eU(10464)) && nU.__esModule ? nU : {
      default: nU
    }).default;
    jU.d = FU
  },
  10475: (UU, jU) => {
    Object.defineProperty(jU, "__esModule", {
      value: !0
    }), jU.capitalize = function(UU) {
      return UU.charAt(0).toUpperCase() + UU.substr(1)
    }, jU.clamp = function(UU, jU, eU) {
      return Math.min(Math.max(UU, jU), eU)
    }
  },
  8181: (UU, jU, eU) => {
    var nU = eU(8187);

    function FU() {}

    function OU() {}
    OU.resetWarningCache = FU, UU.exports = function() {
      function UU(UU, jU, eU, FU, OU, pU) {
        if (pU !== nU) {
          var KU = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw KU.name = "Invariant Violation", KU
        }
      }

      function jU() {
        return UU
      }
      UU.isRequired = UU;
      var eU = {
        array: UU,
        bigint: UU,
        bool: UU,
        func: UU,
        number: UU,
        object: UU,
        string: UU,
        symbol: UU,
        any: UU,
        arrayOf: jU,
        element: UU,
        elementType: UU,
        instanceOf: jU,
        node: UU,
        objectOf: jU,
        oneOf: jU,
        oneOfType: jU,
        shape: jU,
        exact: jU,
        checkPropTypes: OU,
        resetWarningCache: FU
      };
      return eU.PropTypes = eU, eU
    }
  },
  8179: (UU, jU, eU) => {
    UU.exports = eU(8181)()
  },
  8187: UU => {
    UU.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  10468: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => SU
    });
    var nU = function() {
        if ("undefined" !== typeof Map) return Map;

        function UU(UU, jU) {
          var eU = -1;
          return UU.some((function(UU, nU) {
            return UU[0] === jU && (eU = nU, !0)
          })), eU
        }
        return function() {
          function jU() {
            this.__entries__ = []
          }
          return Object.defineProperty(jU.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), jU.prototype.get = function(jU) {
            var eU = UU(this.__entries__, jU),
              nU = this.__entries__[eU];
            return nU && nU[1]
          }, jU.prototype.set = function(jU, eU) {
            var nU = UU(this.__entries__, jU);
            ~nU ? this.__entries__[nU][1] = eU : this.__entries__.push([jU, eU])
          }, jU.prototype.delete = function(jU) {
            var eU = this.__entries__,
              nU = UU(eU, jU);
            ~nU && eU.splice(nU, 1)
          }, jU.prototype.has = function(jU) {
            return !!~UU(this.__entries__, jU)
          }, jU.prototype.clear = function() {
            this.__entries__.splice(0)
          }, jU.prototype.forEach = function(UU, jU) {
            void 0 === jU && (jU = null);
            for (var eU = 0, nU = this.__entries__; eU < nU.length; eU++) {
              var FU = nU[eU];
              UU.call(jU, FU[1], FU[0])
            }
          }, jU
        }()
      }(),
      FU = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      OU = "undefined" !== typeof eU.g && eU.g.Math === Math ? eU.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      pU = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(OU) : function(UU) {
        return setTimeout((function() {
          return UU(Date.now())
        }), 1e3 / 60)
      };
    var KU = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      TU = "undefined" !== typeof MutationObserver,
      wU = function() {
        function UU() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(UU, jU) {
            var eU = !1,
              nU = !1,
              FU = 0;

            function OU() {
              eU && (eU = !1, UU()), nU && TU()
            }

            function KU() {
              pU(OU)
            }

            function TU() {
              var UU = Date.now();
              if (eU) {
                if (UU - FU < 2) return;
                nU = !0
              } else eU = !0, nU = !1, setTimeout(KU, jU);
              FU = UU
            }
            return TU
          }(this.refresh.bind(this), 20)
        }
        return UU.prototype.addObserver = function(UU) {
          ~this.observers_.indexOf(UU) || this.observers_.push(UU), this.connected_ || this.connect_()
        }, UU.prototype.removeObserver = function(UU) {
          var jU = this.observers_,
            eU = jU.indexOf(UU);
          ~eU && jU.splice(eU, 1), !jU.length && this.connected_ && this.disconnect_()
        }, UU.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, UU.prototype.updateObservers_ = function() {
          var UU = this.observers_.filter((function(UU) {
            return UU.gatherActive(), UU.hasActive()
          }));
          return UU.forEach((function(UU) {
            return UU.broadcastActive()
          })), UU.length > 0
        }, UU.prototype.connect_ = function() {
          FU && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), TU ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, UU.prototype.disconnect_ = function() {
          FU && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, UU.prototype.onTransitionEnd_ = function(UU) {
          var jU = UU.propertyName,
            eU = void 0 === jU ? "" : jU;
          KU.some((function(UU) {
            return !!~eU.indexOf(UU)
          })) && this.refresh()
        }, UU.getInstance = function() {
          return this.instance_ || (this.instance_ = new UU), this.instance_
        }, UU.instance_ = null, UU
      }(),
      qU = function(UU, jU) {
        for (var eU = 0, nU = Object.keys(jU); eU < nU.length; eU++) {
          var FU = nU[eU];
          Object.defineProperty(UU, FU, {
            value: jU[FU],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return UU
      },
      uU = function(UU) {
        return UU && UU.ownerDocument && UU.ownerDocument.defaultView || OU
      },
      AU = fU(0, 0, 0, 0);

    function lU(UU) {
      return parseFloat(UU) || 0
    }

    function JU(UU) {
      for (var jU = [], eU = 1; eU < arguments.length; eU++) jU[eU - 1] = arguments[eU];
      return jU.reduce((function(jU, eU) {
        return jU + lU(UU["border-" + eU + "-width"])
      }), 0)
    }

    function WU(UU) {
      var jU = UU.clientWidth,
        eU = UU.clientHeight;
      if (!jU && !eU) return AU;
      var nU = uU(UU).getComputedStyle(UU),
        FU = function(UU) {
          for (var jU = {}, eU = 0, nU = ["top", "right", "bottom", "left"]; eU < nU.length; eU++) {
            var FU = nU[eU],
              OU = UU["padding-" + FU];
            jU[FU] = lU(OU)
          }
          return jU
        }(nU),
        OU = FU.left + FU.right,
        pU = FU.top + FU.bottom,
        KU = lU(nU.width),
        TU = lU(nU.height);
      if ("border-box" === nU.boxSizing && (Math.round(KU + OU) !== jU && (KU -= JU(nU, "left", "right") + OU), Math.round(TU + pU) !== eU && (TU -= JU(nU, "top", "bottom") + pU)), ! function(UU) {
          return UU === uU(UU).document.documentElement
        }(UU)) {
        var wU = Math.round(KU + OU) - jU,
          qU = Math.round(TU + pU) - eU;
        1 !== Math.abs(wU) && (KU -= wU), 1 !== Math.abs(qU) && (TU -= qU)
      }
      return fU(FU.left, FU.top, KU, TU)
    }
    var aU = "undefined" !== typeof SVGGraphicsElement ? function(UU) {
      return UU instanceof uU(UU).SVGGraphicsElement
    } : function(UU) {
      return UU instanceof uU(UU).SVGElement && "function" === typeof UU.getBBox
    };

    function zU(UU) {
      return FU ? aU(UU) ? function(UU) {
        var jU = UU.getBBox();
        return fU(0, 0, jU.width, jU.height)
      }(UU) : WU(UU) : AU
    }

    function fU(UU, jU, eU, nU) {
      return {
        x: UU,
        y: jU,
        width: eU,
        height: nU
      }
    }
    var tU = function() {
        function UU(UU) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = fU(0, 0, 0, 0), this.target = UU
        }
        return UU.prototype.isActive = function() {
          var UU = zU(this.target);
          return this.contentRect_ = UU, UU.width !== this.broadcastWidth || UU.height !== this.broadcastHeight
        }, UU.prototype.broadcastRect = function() {
          var UU = this.contentRect_;
          return this.broadcastWidth = UU.width, this.broadcastHeight = UU.height, UU
        }, UU
      }(),
      HU = function(UU, jU) {
        var eU = function(UU) {
          var jU = UU.x,
            eU = UU.y,
            nU = UU.width,
            FU = UU.height,
            OU = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            pU = Object.create(OU.prototype);
          return qU(pU, {
            x: jU,
            y: eU,
            width: nU,
            height: FU,
            top: eU,
            right: jU + nU,
            bottom: FU + eU,
            left: jU
          }), pU
        }(jU);
        qU(this, {
          target: UU,
          contentRect: eU
        })
      },
      DU = function() {
        function UU(UU, jU, eU) {
          if (this.activeObservations_ = [], this.observations_ = new nU, "function" !== typeof UU) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = UU, this.controller_ = jU, this.callbackCtx_ = eU
        }
        return UU.prototype.observe = function(UU) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(UU instanceof uU(UU).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var jU = this.observations_;
            jU.has(UU) || (jU.set(UU, new tU(UU)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, UU.prototype.unobserve = function(UU) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(UU instanceof uU(UU).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var jU = this.observations_;
            jU.has(UU) && (jU.delete(UU), jU.size || this.controller_.removeObserver(this))
          }
        }, UU.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, UU.prototype.gatherActive = function() {
          var UU = this;
          this.clearActive(), this.observations_.forEach((function(jU) {
            jU.isActive() && UU.activeObservations_.push(jU)
          }))
        }, UU.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var UU = this.callbackCtx_,
              jU = this.activeObservations_.map((function(UU) {
                return new HU(UU.target, UU.broadcastRect())
              }));
            this.callback_.call(UU, jU, UU), this.clearActive()
          }
        }, UU.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, UU.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, UU
      }(),
      RU = "undefined" !== typeof WeakMap ? new WeakMap : new nU,
      LU = function UU(jU) {
        if (!(this instanceof UU)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var eU = wU.getInstance(),
          nU = new DU(jU, eU, this);
        RU.set(this, nU)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(UU) {
      LU.prototype[UU] = function() {
        var jU;
        return (jU = RU.get(this))[UU].apply(jU, arguments)
      }
    }));
    const SU = "undefined" !== typeof OU.ResizeObserver ? OU.ResizeObserver : LU
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);