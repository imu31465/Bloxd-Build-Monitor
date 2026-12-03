export const id = 131;
export const ids = [131];
export const modules = {
  6627: (UU, uU, FU) => {
    function tU(UU) {
      return tU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, tU(UU)
    }
    Object.defineProperty(uU, "__esModule", {
      value: !0
    }), uU.default = void 0;
    var aU = oU(FU(1331)),
      gU = function(UU, uU) {
        if (!uU && UU && UU.__esModule) return UU;
        if (null === UU || "object" !== tU(UU) && "function" !== typeof UU) return {
          default: UU
        };
        var FU = AU(uU);
        if (FU && FU.has(UU)) return FU.get(UU);
        var aU = {},
          gU = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var pU in UU)
          if ("default" !== pU && Object.prototype.hasOwnProperty.call(UU, pU)) {
            var nU = gU ? Object.getOwnPropertyDescriptor(UU, pU) : null;
            nU && (nU.get || nU.set) ? Object.defineProperty(aU, pU, nU) : aU[pU] = UU[pU]
          } aU.default = UU, FU && FU.set(UU, aU);
        return aU
      }(FU(55)),
      pU = oU(FU(6586)),
      nU = oU(FU(6631)),
      NU = FU(6639),
      dU = FU(1548);

    function AU(UU) {
      if ("function" !== typeof WeakMap) return null;
      var uU = new WeakMap,
        FU = new WeakMap;
      return (AU = function(UU) {
        return UU ? FU : uU
      })(UU)
    }

    function oU(UU) {
      return UU && UU.__esModule ? UU : {
        default: UU
      }
    }

    function WU(UU, uU) {
      var FU = "undefined" !== typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
      if (!FU) {
        if (Array.isArray(UU) || (FU = function(UU, uU) {
            if (!UU) return;
            if ("string" === typeof UU) return KU(UU, uU);
            var FU = Object.prototype.toString.call(UU).slice(8, -1);
            "Object" === FU && UU.constructor && (FU = UU.constructor.name);
            if ("Map" === FU || "Set" === FU) return Array.from(UU);
            if ("Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU)) return KU(UU, uU)
          }(UU)) || uU && UU && "number" === typeof UU.length) {
          FU && (UU = FU);
          var tU = 0,
            aU = function() {};
          return {
            s: aU,
            n: function() {
              return tU >= UU.length ? {
                done: !0
              } : {
                done: !1,
                value: UU[tU++]
              }
            },
            e: function(UU) {
              throw UU
            },
            f: aU
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var gU, pU = !0,
        nU = !1;
      return {
        s: function() {
          FU = FU.call(UU)
        },
        n: function() {
          var UU = FU.next();
          return pU = UU.done, UU
        },
        e: function(UU) {
          nU = !0, gU = UU
        },
        f: function() {
          try {
            pU || null == FU.return || FU.return()
          } finally {
            if (nU) throw gU
          }
        }
      }
    }

    function KU(UU, uU) {
      (null == uU || uU > UU.length) && (uU = UU.length);
      for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
      return tU
    }

    function xU(UU, uU) {
      for (var FU = 0; FU < uU.length; FU++) {
        var tU = uU[FU];
        tU.enumerable = tU.enumerable || !1, tU.configurable = !0, "value" in tU && (tU.writable = !0), Object.defineProperty(UU, tU.key, tU)
      }
    }

    function LU(UU, uU) {
      return LU = Object.setPrototypeOf || function(UU, uU) {
        return UU.__proto__ = uU, UU
      }, LU(UU, uU)
    }

    function eU(UU) {
      var uU = function() {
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
        var FU, aU = qU(UU);
        if (uU) {
          var gU = qU(this).constructor;
          FU = Reflect.construct(aU, arguments, gU)
        } else FU = aU.apply(this, arguments);
        return function(UU, uU) {
          if (uU && ("object" === tU(uU) || "function" === typeof uU)) return uU;
          if (void 0 !== uU) throw new TypeError("Derived constructors may only return object or undefined");
          return bU(UU)
        }(this, FU)
      }
    }

    function bU(UU) {
      if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return UU
    }

    function qU(UU) {
      return qU = Object.setPrototypeOf ? Object.getPrototypeOf : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, qU(UU)
    }

    function CU(UU, uU, FU) {
      return uU in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }
    var vU = {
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
      iU = function(UU) {
        ! function(UU, uU) {
          if ("function" !== typeof uU && null !== uU) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(UU, "prototype", {
            value: Object.create(uU && uU.prototype, {
              constructor: {
                value: UU,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), uU && LU(UU, uU)
        }(pU, UU);
        var uU, FU, tU, gU = eU(pU);

        function pU(UU, uU) {
          var FU;
          return function(UU, uU) {
            if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
          }(this, pU), CU(bU(FU = gU.call(this, UU, uU)), "handleFormat", (function(UU) {
            var uU = FU.props.format;
            return uU ? uU(UU) : UU
          })), CU(bU(FU), "handleUpdate", (function() {
            if (FU.slider) {
              var UU = FU.props.orientation,
                uU = (0, NU.capitalize)(vU.orientation[UU].dimension),
                tU = FU.slider["offset".concat(uU)],
                aU = FU.handle["offset".concat(uU)];
              FU.setState({
                limit: tU - aU,
                grab: aU / 2
              })
            }
          })), CU(bU(FU), "handleStart", (function(UU) {
            var uU = FU.props.onChangeStart;
            document.addEventListener("mousemove", FU.handleDrag), document.addEventListener("mouseup", FU.handleEnd), FU.setState({
              active: !0
            }, (function() {
              uU && uU(UU)
            }))
          })), CU(bU(FU), "handleDrag", (function(UU) {
            UU.stopPropagation();
            var uU = FU.props.onChange,
              tU = UU.target,
              aU = tU.className,
              gU = tU.classList,
              pU = tU.dataset;
            if (uU && "rangeslider__labels" !== aU) {
              var nU = FU.position(UU);
              gU && gU.contains("rangeslider__label-item") && pU.value && (nU = parseFloat(pU.value)), uU && uU(nU, UU)
            }
          })), CU(bU(FU), "handleEnd", (function(UU) {
            var uU = FU.props.onChangeComplete;
            FU.setState({
              active: !1
            }, (function() {
              uU && uU(UU)
            })), document.removeEventListener("mousemove", FU.handleDrag), document.removeEventListener("mouseup", FU.handleEnd)
          })), CU(bU(FU), "handleKeyDown", (function(UU) {
            UU.preventDefault();
            var uU, tU = UU.keyCode,
              aU = FU.props,
              gU = aU.value,
              pU = aU.min,
              nU = aU.max,
              NU = aU.step,
              dU = aU.onChange;
            switch (tU) {
              case 38:
              case 39:
                uU = gU + NU > nU ? nU : gU + NU, dU && dU(uU, UU);
                break;
              case 37:
              case 40:
                uU = gU - NU < pU ? pU : gU - NU, dU && dU(uU, UU)
            }
          })), CU(bU(FU), "getPositionFromValue", (function(UU) {
            var uU = FU.state.limit,
              tU = FU.props,
              aU = tU.min,
              gU = (UU - aU) / (tU.max - aU);
            return Math.round(gU * uU)
          })), CU(bU(FU), "getValueFromPosition", (function(UU) {
            var uU = FU.state.limit,
              tU = FU.props,
              aU = tU.orientation,
              gU = tU.min,
              pU = tU.max,
              nU = tU.step,
              dU = (0, NU.clamp)(UU, 0, uU) / (uU || 1),
              AU = nU * Math.round(dU * (pU - gU) / nU),
              oU = "horizontal" === aU ? AU + gU : pU - AU;
            return (0, NU.clamp)(oU, gU, pU)
          })), CU(bU(FU), "position", (function(UU) {
            var uU = FU.state.grab,
              tU = FU.props,
              aU = tU.orientation,
              gU = tU.reverse,
              pU = FU.slider,
              nU = vU.orientation[aU].coordinate,
              dU = gU ? vU.orientation[aU].reverseDirection : vU.orientation[aU].direction,
              AU = "client".concat((0, NU.capitalize)(nU)),
              oU = UU.touches ? UU.touches[0][AU] : UU[AU],
              WU = pU.getBoundingClientRect()[dU],
              KU = gU ? WU - oU - uU : oU - WU - uU;
            return FU.getValueFromPosition(KU)
          })), CU(bU(FU), "coordinates", (function(UU) {
            var uU = FU.state,
              tU = uU.limit,
              aU = uU.grab,
              gU = FU.props.orientation,
              pU = FU.getValueFromPosition(UU),
              nU = FU.getPositionFromValue(pU),
              NU = "horizontal" === gU ? nU + aU : nU;
            return {
              fill: "horizontal" === gU ? NU : tU - NU,
              handle: NU,
              label: NU
            }
          })), CU(bU(FU), "renderLabels", (function(UU) {
            return (0, dU.jsx)("ul", {
              ref: function(UU) {
                FU.labels = UU
              },
              className: (0, aU.default)("rangeslider__labels"),
              children: UU
            })
          })), FU.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, FU
        }
        return uU = pU, (FU = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new nU.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var UU = this,
              uU = this.props,
              FU = uU.value,
              tU = uU.orientation,
              gU = uU.className,
              pU = uU.tooltip,
              nU = uU.reverse,
              NU = uU.labels,
              AU = uU.min,
              oU = uU.max,
              KU = uU.handleLabel,
              xU = this.state.active,
              LU = vU.orientation[tU].dimension,
              eU = nU ? vU.orientation[tU].reverseDirection : vU.orientation[tU].direction,
              bU = this.getPositionFromValue(FU),
              qU = this.coordinates(bU),
              iU = CU({}, LU, "".concat(qU.fill, "px")),
              sU = CU({}, eU, "".concat(qU.handle, "px")),
              GU = pU && xU,
              PU = [],
              hU = Object.keys(NU);
            if (hU.length > 0) {
              var EU, yU = WU(hU = hU.sort((function(UU, uU) {
                return nU ? UU - uU : uU - UU
              })));
              try {
                for (yU.s(); !(EU = yU.n()).done;) {
                  var cU = EU.value,
                    zU = this.getPositionFromValue(cU),
                    JU = this.coordinates(zU),
                    SU = CU({}, eU, "".concat(JU.label, "px"));
                  PU.push((0, dU.jsx)("li", {
                    className: (0, aU.default)("rangeslider__label-item"),
                    "data-value": cU,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: SU,
                    children: this.props.labels[cU]
                  }, cU))
                }
              } catch (ZU) {
                yU.e(ZU)
              } finally {
                yU.f()
              }
            }
            return (0, dU.jsxs)("div", {
              ref: function(uU) {
                UU.slider = uU
              },
              className: (0, aU.default)("rangeslider", "rangeslider-".concat(tU), {
                "rangeslider-reverse": nU
              }, gU),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": AU,
              "aria-valuemax": oU,
              "aria-valuenow": FU,
              "aria-orientation": tU,
              children: [(0, dU.jsx)("div", {
                className: "rangeslider__fill",
                style: iU
              }), (0, dU.jsxs)("div", {
                ref: function(uU) {
                  UU.handle = uU
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: sU,
                tabIndex: 0,
                children: [GU && (0, dU.jsx)("div", {
                  ref: function(uU) {
                    UU.tooltip = uU
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, dU.jsx)("span", {
                    children: this.handleFormat(FU)
                  })
                }), (0, dU.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: KU
                })]
              }), NU && this.renderLabels(PU)]
            })
          }
        }]) && xU(uU.prototype, FU), tU && xU(uU, tU), Object.defineProperty(uU, "prototype", {
          writable: !1
        }), pU
      }(gU.Component);
    CU(iU, "propTypes", {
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
    }), CU(iU, "defaultProps", {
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
    var sU = iU;
    uU.default = sU
  },
  6621: (UU, uU, FU) => {
    var tU;
    uU.e = void 0;
    var aU = ((tU = FU(6627)) && tU.__esModule ? tU : {
      default: tU
    }).default;
    uU.e = aU
  },
  6639: (UU, uU) => {
    Object.defineProperty(uU, "__esModule", {
      value: !0
    }), uU.capitalize = function(UU) {
      return UU.charAt(0).toUpperCase() + UU.substr(1)
    }, uU.clamp = function(UU, uU, FU) {
      return Math.min(Math.max(UU, uU), FU)
    }
  },
  6590: (UU, uU, FU) => {
    var tU = FU(6593);

    function aU() {}

    function gU() {}
    gU.resetWarningCache = aU, UU.exports = function() {
      function UU(UU, uU, FU, aU, gU, pU) {
        if (pU !== tU) {
          var nU = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw nU.name = "Invariant Violation", nU
        }
      }

      function uU() {
        return UU
      }
      UU.isRequired = UU;
      var FU = {
        array: UU,
        bigint: UU,
        bool: UU,
        func: UU,
        number: UU,
        object: UU,
        string: UU,
        symbol: UU,
        any: UU,
        arrayOf: uU,
        element: UU,
        elementType: UU,
        instanceOf: uU,
        node: UU,
        objectOf: uU,
        oneOf: uU,
        oneOfType: uU,
        shape: uU,
        exact: uU,
        checkPropTypes: gU,
        resetWarningCache: aU
      };
      return FU.PropTypes = FU, FU
    }
  },
  6586: (UU, uU, FU) => {
    UU.exports = FU(6590)()
  },
  6593: UU => {
    UU.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  6631: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => PU
    });
    var tU = function() {
        if ("undefined" !== typeof Map) return Map;

        function UU(UU, uU) {
          var FU = -1;
          return UU.some((function(UU, tU) {
            return UU[0] === uU && (FU = tU, !0)
          })), FU
        }
        return function() {
          function uU() {
            this.__entries__ = []
          }
          return Object.defineProperty(uU.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), uU.prototype.get = function(uU) {
            var FU = UU(this.__entries__, uU),
              tU = this.__entries__[FU];
            return tU && tU[1]
          }, uU.prototype.set = function(uU, FU) {
            var tU = UU(this.__entries__, uU);
            ~tU ? this.__entries__[tU][1] = FU : this.__entries__.push([uU, FU])
          }, uU.prototype.delete = function(uU) {
            var FU = this.__entries__,
              tU = UU(FU, uU);
            ~tU && FU.splice(tU, 1)
          }, uU.prototype.has = function(uU) {
            return !!~UU(this.__entries__, uU)
          }, uU.prototype.clear = function() {
            this.__entries__.splice(0)
          }, uU.prototype.forEach = function(UU, uU) {
            void 0 === uU && (uU = null);
            for (var FU = 0, tU = this.__entries__; FU < tU.length; FU++) {
              var aU = tU[FU];
              UU.call(uU, aU[1], aU[0])
            }
          }, uU
        }()
      }(),
      aU = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      gU = "undefined" !== typeof FU.g && FU.g.Math === Math ? FU.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      pU = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(gU) : function(UU) {
        return setTimeout((function() {
          return UU(Date.now())
        }), 1e3 / 60)
      };
    var nU = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      NU = "undefined" !== typeof MutationObserver,
      dU = function() {
        function UU() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(UU, uU) {
            var FU = !1,
              tU = !1,
              aU = 0;

            function gU() {
              FU && (FU = !1, UU()), tU && NU()
            }

            function nU() {
              pU(gU)
            }

            function NU() {
              var UU = Date.now();
              if (FU) {
                if (UU - aU < 2) return;
                tU = !0
              } else FU = !0, tU = !1, setTimeout(nU, uU);
              aU = UU
            }
            return NU
          }(this.refresh.bind(this), 20)
        }
        return UU.prototype.addObserver = function(UU) {
          ~this.observers_.indexOf(UU) || this.observers_.push(UU), this.connected_ || this.connect_()
        }, UU.prototype.removeObserver = function(UU) {
          var uU = this.observers_,
            FU = uU.indexOf(UU);
          ~FU && uU.splice(FU, 1), !uU.length && this.connected_ && this.disconnect_()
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
          aU && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), NU ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, UU.prototype.disconnect_ = function() {
          aU && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, UU.prototype.onTransitionEnd_ = function(UU) {
          var uU = UU.propertyName,
            FU = void 0 === uU ? "" : uU;
          nU.some((function(UU) {
            return !!~FU.indexOf(UU)
          })) && this.refresh()
        }, UU.getInstance = function() {
          return this.instance_ || (this.instance_ = new UU), this.instance_
        }, UU.instance_ = null, UU
      }(),
      AU = function(UU, uU) {
        for (var FU = 0, tU = Object.keys(uU); FU < tU.length; FU++) {
          var aU = tU[FU];
          Object.defineProperty(UU, aU, {
            value: uU[aU],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return UU
      },
      oU = function(UU) {
        return UU && UU.ownerDocument && UU.ownerDocument.defaultView || gU
      },
      WU = qU(0, 0, 0, 0);

    function KU(UU) {
      return parseFloat(UU) || 0
    }

    function xU(UU) {
      for (var uU = [], FU = 1; FU < arguments.length; FU++) uU[FU - 1] = arguments[FU];
      return uU.reduce((function(uU, FU) {
        return uU + KU(UU["border-" + FU + "-width"])
      }), 0)
    }

    function LU(UU) {
      var uU = UU.clientWidth,
        FU = UU.clientHeight;
      if (!uU && !FU) return WU;
      var tU = oU(UU).getComputedStyle(UU),
        aU = function(UU) {
          for (var uU = {}, FU = 0, tU = ["top", "right", "bottom", "left"]; FU < tU.length; FU++) {
            var aU = tU[FU],
              gU = UU["padding-" + aU];
            uU[aU] = KU(gU)
          }
          return uU
        }(tU),
        gU = aU.left + aU.right,
        pU = aU.top + aU.bottom,
        nU = KU(tU.width),
        NU = KU(tU.height);
      if ("border-box" === tU.boxSizing && (Math.round(nU + gU) !== uU && (nU -= xU(tU, "left", "right") + gU), Math.round(NU + pU) !== FU && (NU -= xU(tU, "top", "bottom") + pU)), ! function(UU) {
          return UU === oU(UU).document.documentElement
        }(UU)) {
        var dU = Math.round(nU + gU) - uU,
          AU = Math.round(NU + pU) - FU;
        1 !== Math.abs(dU) && (nU -= dU), 1 !== Math.abs(AU) && (NU -= AU)
      }
      return qU(aU.left, aU.top, nU, NU)
    }
    var eU = "undefined" !== typeof SVGGraphicsElement ? function(UU) {
      return UU instanceof oU(UU).SVGGraphicsElement
    } : function(UU) {
      return UU instanceof oU(UU).SVGElement && "function" === typeof UU.getBBox
    };

    function bU(UU) {
      return aU ? eU(UU) ? function(UU) {
        var uU = UU.getBBox();
        return qU(0, 0, uU.width, uU.height)
      }(UU) : LU(UU) : WU
    }

    function qU(UU, uU, FU, tU) {
      return {
        x: UU,
        y: uU,
        width: FU,
        height: tU
      }
    }
    var CU = function() {
        function UU(UU) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = qU(0, 0, 0, 0), this.target = UU
        }
        return UU.prototype.isActive = function() {
          var UU = bU(this.target);
          return this.contentRect_ = UU, UU.width !== this.broadcastWidth || UU.height !== this.broadcastHeight
        }, UU.prototype.broadcastRect = function() {
          var UU = this.contentRect_;
          return this.broadcastWidth = UU.width, this.broadcastHeight = UU.height, UU
        }, UU
      }(),
      vU = function(UU, uU) {
        var FU = function(UU) {
          var uU = UU.x,
            FU = UU.y,
            tU = UU.width,
            aU = UU.height,
            gU = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            pU = Object.create(gU.prototype);
          return AU(pU, {
            x: uU,
            y: FU,
            width: tU,
            height: aU,
            top: FU,
            right: uU + tU,
            bottom: aU + FU,
            left: uU
          }), pU
        }(uU);
        AU(this, {
          target: UU,
          contentRect: FU
        })
      },
      iU = function() {
        function UU(UU, uU, FU) {
          if (this.activeObservations_ = [], this.observations_ = new tU, "function" !== typeof UU) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = UU, this.controller_ = uU, this.callbackCtx_ = FU
        }
        return UU.prototype.observe = function(UU) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(UU instanceof oU(UU).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var uU = this.observations_;
            uU.has(UU) || (uU.set(UU, new CU(UU)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, UU.prototype.unobserve = function(UU) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(UU instanceof oU(UU).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var uU = this.observations_;
            uU.has(UU) && (uU.delete(UU), uU.size || this.controller_.removeObserver(this))
          }
        }, UU.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, UU.prototype.gatherActive = function() {
          var UU = this;
          this.clearActive(), this.observations_.forEach((function(uU) {
            uU.isActive() && UU.activeObservations_.push(uU)
          }))
        }, UU.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var UU = this.callbackCtx_,
              uU = this.activeObservations_.map((function(UU) {
                return new vU(UU.target, UU.broadcastRect())
              }));
            this.callback_.call(UU, uU, UU), this.clearActive()
          }
        }, UU.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, UU.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, UU
      }(),
      sU = "undefined" !== typeof WeakMap ? new WeakMap : new tU,
      GU = function UU(uU) {
        if (!(this instanceof UU)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var FU = dU.getInstance(),
          tU = new iU(uU, FU, this);
        sU.set(this, tU)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(UU) {
      GU.prototype[UU] = function() {
        var uU;
        return (uU = sU.get(this))[UU].apply(uU, arguments)
      }
    }));
    const PU = "undefined" !== typeof gU.ResizeObserver ? gU.ResizeObserver : GU
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);