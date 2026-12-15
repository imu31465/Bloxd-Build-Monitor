export const id = 156;
export const ids = [156];
export const modules = {
  9557: (DD, JD, FD) => {
    function kD(DD) {
      return kD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, kD(DD)
    }
    Object.defineProperty(JD, "__esModule", {
      value: !0
    }), JD.default = void 0;
    var sD = jD(FD(1319)),
      UD = function(DD, JD) {
        if (!JD && DD && DD.__esModule) return DD;
        if (null === DD || "object" !== kD(DD) && "function" !== typeof DD) return {
          default: DD
        };
        var FD = zD(JD);
        if (FD && FD.has(DD)) return FD.get(DD);
        var sD = {},
          UD = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var xD in DD)
          if ("default" !== xD && Object.prototype.hasOwnProperty.call(DD, xD)) {
            var dD = UD ? Object.getOwnPropertyDescriptor(DD, xD) : null;
            dD && (dD.get || dD.set) ? Object.defineProperty(sD, xD, dD) : sD[xD] = DD[xD]
          } sD.default = DD, FD && FD.set(DD, sD);
        return sD
      }(FD(66)),
      xD = jD(FD(7727)),
      dD = jD(FD(9564)),
      uD = FD(9572),
      pD = FD(1349);

    function zD(DD) {
      if ("function" !== typeof WeakMap) return null;
      var JD = new WeakMap,
        FD = new WeakMap;
      return (zD = function(DD) {
        return DD ? FD : JD
      })(DD)
    }

    function jD(DD) {
      return DD && DD.__esModule ? DD : {
        default: DD
      }
    }

    function tD(DD, JD) {
      var FD = "undefined" !== typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
      if (!FD) {
        if (Array.isArray(DD) || (FD = function(DD, JD) {
            if (!DD) return;
            if ("string" === typeof DD) return eD(DD, JD);
            var FD = Object.prototype.toString.call(DD).slice(8, -1);
            "Object" === FD && DD.constructor && (FD = DD.constructor.name);
            if ("Map" === FD || "Set" === FD) return Array.from(DD);
            if ("Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD)) return eD(DD, JD)
          }(DD)) || JD && DD && "number" === typeof DD.length) {
          FD && (DD = FD);
          var kD = 0,
            sD = function() {};
          return {
            s: sD,
            n: function() {
              return kD >= DD.length ? {
                done: !0
              } : {
                done: !1,
                value: DD[kD++]
              }
            },
            e: function(DD) {
              throw DD
            },
            f: sD
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var UD, xD = !0,
        dD = !1;
      return {
        s: function() {
          FD = FD.call(DD)
        },
        n: function() {
          var DD = FD.next();
          return xD = DD.done, DD
        },
        e: function(DD) {
          dD = !0, UD = DD
        },
        f: function() {
          try {
            xD || null == FD.return || FD.return()
          } finally {
            if (dD) throw UD
          }
        }
      }
    }

    function eD(DD, JD) {
      (null == JD || JD > DD.length) && (JD = DD.length);
      for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
      return kD
    }

    function yD(DD, JD) {
      for (var FD = 0; FD < JD.length; FD++) {
        var kD = JD[FD];
        kD.enumerable = kD.enumerable || !1, kD.configurable = !0, "value" in kD && (kD.writable = !0), Object.defineProperty(DD, kD.key, kD)
      }
    }

    function hD(DD, JD) {
      return hD = Object.setPrototypeOf || function(DD, JD) {
        return DD.__proto__ = JD, DD
      }, hD(DD, JD)
    }

    function rD(DD) {
      var JD = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (DD) {
          return !1
        }
      }();
      return function() {
        var FD, sD = BD(DD);
        if (JD) {
          var UD = BD(this).constructor;
          FD = Reflect.construct(sD, arguments, UD)
        } else FD = sD.apply(this, arguments);
        return function(DD, JD) {
          if (JD && ("object" === kD(JD) || "function" === typeof JD)) return JD;
          if (void 0 !== JD) throw new TypeError("Derived constructors may only return object or undefined");
          return GD(DD)
        }(this, FD)
      }
    }

    function GD(DD) {
      if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return DD
    }

    function BD(DD) {
      return BD = Object.setPrototypeOf ? Object.getPrototypeOf : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, BD(DD)
    }

    function LD(DD, JD, FD) {
      return JD in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }
    var SD = {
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
      fD = function(DD) {
        ! function(DD, JD) {
          if ("function" !== typeof JD && null !== JD) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(DD, "prototype", {
            value: Object.create(JD && JD.prototype, {
              constructor: {
                value: DD,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), JD && hD(DD, JD)
        }(xD, DD);
        var JD, FD, kD, UD = rD(xD);

        function xD(DD, JD) {
          var FD;
          return function(DD, JD) {
            if (!(DD instanceof JD)) throw new TypeError("Cannot call a class as a function")
          }(this, xD), LD(GD(FD = UD.call(this, DD, JD)), "handleFormat", (function(DD) {
            var JD = FD.props.format;
            return JD ? JD(DD) : DD
          })), LD(GD(FD), "handleUpdate", (function() {
            if (FD.slider) {
              var DD = FD.props.orientation,
                JD = (0, uD.capitalize)(SD.orientation[DD].dimension),
                kD = FD.slider["offset".concat(JD)],
                sD = FD.handle["offset".concat(JD)];
              FD.setState({
                limit: kD - sD,
                grab: sD / 2
              })
            }
          })), LD(GD(FD), "handleStart", (function(DD) {
            var JD = FD.props.onChangeStart;
            document.addEventListener("mousemove", FD.handleDrag), document.addEventListener("mouseup", FD.handleEnd), FD.setState({
              active: !0
            }, (function() {
              JD && JD(DD)
            }))
          })), LD(GD(FD), "handleDrag", (function(DD) {
            DD.stopPropagation();
            var JD = FD.props.onChange,
              kD = DD.target,
              sD = kD.className,
              UD = kD.classList,
              xD = kD.dataset;
            if (JD && "rangeslider__labels" !== sD) {
              var dD = FD.position(DD);
              UD && UD.contains("rangeslider__label-item") && xD.value && (dD = parseFloat(xD.value)), JD && JD(dD, DD)
            }
          })), LD(GD(FD), "handleEnd", (function(DD) {
            var JD = FD.props.onChangeComplete;
            FD.setState({
              active: !1
            }, (function() {
              JD && JD(DD)
            })), document.removeEventListener("mousemove", FD.handleDrag), document.removeEventListener("mouseup", FD.handleEnd)
          })), LD(GD(FD), "handleKeyDown", (function(DD) {
            DD.preventDefault();
            var JD, kD = DD.keyCode,
              sD = FD.props,
              UD = sD.value,
              xD = sD.min,
              dD = sD.max,
              uD = sD.step,
              pD = sD.onChange;
            switch (kD) {
              case 38:
              case 39:
                JD = UD + uD > dD ? dD : UD + uD, pD && pD(JD, DD);
                break;
              case 37:
              case 40:
                JD = UD - uD < xD ? xD : UD - uD, pD && pD(JD, DD)
            }
          })), LD(GD(FD), "getPositionFromValue", (function(DD) {
            var JD = FD.state.limit,
              kD = FD.props,
              sD = kD.min,
              UD = (DD - sD) / (kD.max - sD);
            return Math.round(UD * JD)
          })), LD(GD(FD), "getValueFromPosition", (function(DD) {
            var JD = FD.state.limit,
              kD = FD.props,
              sD = kD.orientation,
              UD = kD.min,
              xD = kD.max,
              dD = kD.step,
              pD = (0, uD.clamp)(DD, 0, JD) / (JD || 1),
              zD = dD * Math.round(pD * (xD - UD) / dD),
              jD = "horizontal" === sD ? zD + UD : xD - zD;
            return (0, uD.clamp)(jD, UD, xD)
          })), LD(GD(FD), "position", (function(DD) {
            var JD = FD.state.grab,
              kD = FD.props,
              sD = kD.orientation,
              UD = kD.reverse,
              xD = FD.slider,
              dD = SD.orientation[sD].coordinate,
              pD = UD ? SD.orientation[sD].reverseDirection : SD.orientation[sD].direction,
              zD = "client".concat((0, uD.capitalize)(dD)),
              jD = DD.touches ? DD.touches[0][zD] : DD[zD],
              tD = xD.getBoundingClientRect()[pD],
              eD = UD ? tD - jD - JD : jD - tD - JD;
            return FD.getValueFromPosition(eD)
          })), LD(GD(FD), "coordinates", (function(DD) {
            var JD = FD.state,
              kD = JD.limit,
              sD = JD.grab,
              UD = FD.props.orientation,
              xD = FD.getValueFromPosition(DD),
              dD = FD.getPositionFromValue(xD),
              uD = "horizontal" === UD ? dD + sD : dD;
            return {
              fill: "horizontal" === UD ? uD : kD - uD,
              handle: uD,
              label: uD
            }
          })), LD(GD(FD), "renderLabels", (function(DD) {
            return (0, pD.jsx)("ul", {
              ref: function(DD) {
                FD.labels = DD
              },
              className: (0, sD.default)("rangeslider__labels"),
              children: DD
            })
          })), FD.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, FD
        }
        return JD = xD, (FD = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new dD.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var DD = this,
              JD = this.props,
              FD = JD.value,
              kD = JD.orientation,
              UD = JD.className,
              xD = JD.tooltip,
              dD = JD.reverse,
              uD = JD.labels,
              zD = JD.min,
              jD = JD.max,
              eD = JD.handleLabel,
              yD = this.state.active,
              hD = SD.orientation[kD].dimension,
              rD = dD ? SD.orientation[kD].reverseDirection : SD.orientation[kD].direction,
              GD = this.getPositionFromValue(FD),
              BD = this.coordinates(GD),
              fD = LD({}, hD, "".concat(BD.fill, "px")),
              nD = LD({}, rD, "".concat(BD.handle, "px")),
              qD = xD && yD,
              ID = [],
              cD = Object.keys(uD);
            if (cD.length > 0) {
              var CD, ZD = tD(cD = cD.sort((function(DD, JD) {
                return dD ? DD - JD : JD - DD
              })));
              try {
                for (ZD.s(); !(CD = ZD.n()).done;) {
                  var VD = CD.value,
                    bD = this.getPositionFromValue(VD),
                    TD = this.coordinates(bD),
                    iD = LD({}, rD, "".concat(TD.label, "px"));
                  ID.push((0, pD.jsx)("li", {
                    className: (0, sD.default)("rangeslider__label-item"),
                    "data-value": VD,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: iD,
                    children: this.props.labels[VD]
                  }, VD))
                }
              } catch (mD) {
                ZD.e(mD)
              } finally {
                ZD.f()
              }
            }
            return (0, pD.jsxs)("div", {
              ref: function(JD) {
                DD.slider = JD
              },
              className: (0, sD.default)("rangeslider", "rangeslider-".concat(kD), {
                "rangeslider-reverse": dD
              }, UD),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": zD,
              "aria-valuemax": jD,
              "aria-valuenow": FD,
              "aria-orientation": kD,
              children: [(0, pD.jsx)("div", {
                className: "rangeslider__fill",
                style: fD
              }), (0, pD.jsxs)("div", {
                ref: function(JD) {
                  DD.handle = JD
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: nD,
                tabIndex: 0,
                children: [qD && (0, pD.jsx)("div", {
                  ref: function(JD) {
                    DD.tooltip = JD
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, pD.jsx)("span", {
                    children: this.handleFormat(FD)
                  })
                }), (0, pD.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: eD
                })]
              }), uD && this.renderLabels(ID)]
            })
          }
        }]) && yD(JD.prototype, FD), kD && yD(JD, kD), Object.defineProperty(JD, "prototype", {
          writable: !1
        }), xD
      }(UD.Component);
    LD(fD, "propTypes", {
      min: xD.default.number,
      max: xD.default.number,
      step: xD.default.number,
      value: xD.default.number,
      orientation: xD.default.string,
      tooltip: xD.default.bool,
      reverse: xD.default.bool,
      labels: xD.default.object,
      handleLabel: xD.default.string,
      format: xD.default.func,
      onChangeStart: xD.default.func,
      onChange: xD.default.func,
      onChangeComplete: xD.default.func
    }), LD(fD, "defaultProps", {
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
    var nD = fD;
    JD.default = nD
  },
  9549: (DD, JD, FD) => {
    var kD;
    JD.b = void 0;
    var sD = ((kD = FD(9557)) && kD.__esModule ? kD : {
      default: kD
    }).default;
    JD.b = sD
  },
  9572: (DD, JD) => {
    Object.defineProperty(JD, "__esModule", {
      value: !0
    }), JD.capitalize = function(DD) {
      return DD.charAt(0).toUpperCase() + DD.substr(1)
    }, JD.clamp = function(DD, JD, FD) {
      return Math.min(Math.max(DD, JD), FD)
    }
  },
  7736: (DD, JD, FD) => {
    var kD = FD(7739);

    function sD() {}

    function UD() {}
    UD.resetWarningCache = sD, DD.exports = function() {
      function DD(DD, JD, FD, sD, UD, xD) {
        if (xD !== kD) {
          var dD = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw dD.name = "Invariant Violation", dD
        }
      }

      function JD() {
        return DD
      }
      DD.isRequired = DD;
      var FD = {
        array: DD,
        bigint: DD,
        bool: DD,
        func: DD,
        number: DD,
        object: DD,
        string: DD,
        symbol: DD,
        any: DD,
        arrayOf: JD,
        element: DD,
        elementType: DD,
        instanceOf: JD,
        node: DD,
        objectOf: JD,
        oneOf: JD,
        oneOfType: JD,
        shape: JD,
        exact: JD,
        checkPropTypes: UD,
        resetWarningCache: sD
      };
      return FD.PropTypes = FD, FD
    }
  },
  7727: (DD, JD, FD) => {
    DD.exports = FD(7736)()
  },
  7739: DD => {
    DD.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9564: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => ID
    });
    var kD = function() {
        if ("undefined" !== typeof Map) return Map;

        function DD(DD, JD) {
          var FD = -1;
          return DD.some((function(DD, kD) {
            return DD[0] === JD && (FD = kD, !0)
          })), FD
        }
        return function() {
          function JD() {
            this.__entries__ = []
          }
          return Object.defineProperty(JD.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), JD.prototype.get = function(JD) {
            var FD = DD(this.__entries__, JD),
              kD = this.__entries__[FD];
            return kD && kD[1]
          }, JD.prototype.set = function(JD, FD) {
            var kD = DD(this.__entries__, JD);
            ~kD ? this.__entries__[kD][1] = FD : this.__entries__.push([JD, FD])
          }, JD.prototype.delete = function(JD) {
            var FD = this.__entries__,
              kD = DD(FD, JD);
            ~kD && FD.splice(kD, 1)
          }, JD.prototype.has = function(JD) {
            return !!~DD(this.__entries__, JD)
          }, JD.prototype.clear = function() {
            this.__entries__.splice(0)
          }, JD.prototype.forEach = function(DD, JD) {
            void 0 === JD && (JD = null);
            for (var FD = 0, kD = this.__entries__; FD < kD.length; FD++) {
              var sD = kD[FD];
              DD.call(JD, sD[1], sD[0])
            }
          }, JD
        }()
      }(),
      sD = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      UD = "undefined" !== typeof FD.g && FD.g.Math === Math ? FD.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      xD = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(UD) : function(DD) {
        return setTimeout((function() {
          return DD(Date.now())
        }), 1e3 / 60)
      };
    var dD = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      uD = "undefined" !== typeof MutationObserver,
      pD = function() {
        function DD() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(DD, JD) {
            var FD = !1,
              kD = !1,
              sD = 0;

            function UD() {
              FD && (FD = !1, DD()), kD && uD()
            }

            function dD() {
              xD(UD)
            }

            function uD() {
              var DD = Date.now();
              if (FD) {
                if (DD - sD < 2) return;
                kD = !0
              } else FD = !0, kD = !1, setTimeout(dD, JD);
              sD = DD
            }
            return uD
          }(this.refresh.bind(this), 20)
        }
        return DD.prototype.addObserver = function(DD) {
          ~this.observers_.indexOf(DD) || this.observers_.push(DD), this.connected_ || this.connect_()
        }, DD.prototype.removeObserver = function(DD) {
          var JD = this.observers_,
            FD = JD.indexOf(DD);
          ~FD && JD.splice(FD, 1), !JD.length && this.connected_ && this.disconnect_()
        }, DD.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, DD.prototype.updateObservers_ = function() {
          var DD = this.observers_.filter((function(DD) {
            return DD.gatherActive(), DD.hasActive()
          }));
          return DD.forEach((function(DD) {
            return DD.broadcastActive()
          })), DD.length > 0
        }, DD.prototype.connect_ = function() {
          sD && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), uD ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, DD.prototype.disconnect_ = function() {
          sD && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, DD.prototype.onTransitionEnd_ = function(DD) {
          var JD = DD.propertyName,
            FD = void 0 === JD ? "" : JD;
          dD.some((function(DD) {
            return !!~FD.indexOf(DD)
          })) && this.refresh()
        }, DD.getInstance = function() {
          return this.instance_ || (this.instance_ = new DD), this.instance_
        }, DD.instance_ = null, DD
      }(),
      zD = function(DD, JD) {
        for (var FD = 0, kD = Object.keys(JD); FD < kD.length; FD++) {
          var sD = kD[FD];
          Object.defineProperty(DD, sD, {
            value: JD[sD],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return DD
      },
      jD = function(DD) {
        return DD && DD.ownerDocument && DD.ownerDocument.defaultView || UD
      },
      tD = BD(0, 0, 0, 0);

    function eD(DD) {
      return parseFloat(DD) || 0
    }

    function yD(DD) {
      for (var JD = [], FD = 1; FD < arguments.length; FD++) JD[FD - 1] = arguments[FD];
      return JD.reduce((function(JD, FD) {
        return JD + eD(DD["border-" + FD + "-width"])
      }), 0)
    }

    function hD(DD) {
      var JD = DD.clientWidth,
        FD = DD.clientHeight;
      if (!JD && !FD) return tD;
      var kD = jD(DD).getComputedStyle(DD),
        sD = function(DD) {
          for (var JD = {}, FD = 0, kD = ["top", "right", "bottom", "left"]; FD < kD.length; FD++) {
            var sD = kD[FD],
              UD = DD["padding-" + sD];
            JD[sD] = eD(UD)
          }
          return JD
        }(kD),
        UD = sD.left + sD.right,
        xD = sD.top + sD.bottom,
        dD = eD(kD.width),
        uD = eD(kD.height);
      if ("border-box" === kD.boxSizing && (Math.round(dD + UD) !== JD && (dD -= yD(kD, "left", "right") + UD), Math.round(uD + xD) !== FD && (uD -= yD(kD, "top", "bottom") + xD)), ! function(DD) {
          return DD === jD(DD).document.documentElement
        }(DD)) {
        var pD = Math.round(dD + UD) - JD,
          zD = Math.round(uD + xD) - FD;
        1 !== Math.abs(pD) && (dD -= pD), 1 !== Math.abs(zD) && (uD -= zD)
      }
      return BD(sD.left, sD.top, dD, uD)
    }
    var rD = "undefined" !== typeof SVGGraphicsElement ? function(DD) {
      return DD instanceof jD(DD).SVGGraphicsElement
    } : function(DD) {
      return DD instanceof jD(DD).SVGElement && "function" === typeof DD.getBBox
    };

    function GD(DD) {
      return sD ? rD(DD) ? function(DD) {
        var JD = DD.getBBox();
        return BD(0, 0, JD.width, JD.height)
      }(DD) : hD(DD) : tD
    }

    function BD(DD, JD, FD, kD) {
      return {
        x: DD,
        y: JD,
        width: FD,
        height: kD
      }
    }
    var LD = function() {
        function DD(DD) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = BD(0, 0, 0, 0), this.target = DD
        }
        return DD.prototype.isActive = function() {
          var DD = GD(this.target);
          return this.contentRect_ = DD, DD.width !== this.broadcastWidth || DD.height !== this.broadcastHeight
        }, DD.prototype.broadcastRect = function() {
          var DD = this.contentRect_;
          return this.broadcastWidth = DD.width, this.broadcastHeight = DD.height, DD
        }, DD
      }(),
      SD = function(DD, JD) {
        var FD = function(DD) {
          var JD = DD.x,
            FD = DD.y,
            kD = DD.width,
            sD = DD.height,
            UD = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            xD = Object.create(UD.prototype);
          return zD(xD, {
            x: JD,
            y: FD,
            width: kD,
            height: sD,
            top: FD,
            right: JD + kD,
            bottom: sD + FD,
            left: JD
          }), xD
        }(JD);
        zD(this, {
          target: DD,
          contentRect: FD
        })
      },
      fD = function() {
        function DD(DD, JD, FD) {
          if (this.activeObservations_ = [], this.observations_ = new kD, "function" !== typeof DD) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = DD, this.controller_ = JD, this.callbackCtx_ = FD
        }
        return DD.prototype.observe = function(DD) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(DD instanceof jD(DD).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var JD = this.observations_;
            JD.has(DD) || (JD.set(DD, new LD(DD)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, DD.prototype.unobserve = function(DD) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(DD instanceof jD(DD).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var JD = this.observations_;
            JD.has(DD) && (JD.delete(DD), JD.size || this.controller_.removeObserver(this))
          }
        }, DD.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, DD.prototype.gatherActive = function() {
          var DD = this;
          this.clearActive(), this.observations_.forEach((function(JD) {
            JD.isActive() && DD.activeObservations_.push(JD)
          }))
        }, DD.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var DD = this.callbackCtx_,
              JD = this.activeObservations_.map((function(DD) {
                return new SD(DD.target, DD.broadcastRect())
              }));
            this.callback_.call(DD, JD, DD), this.clearActive()
          }
        }, DD.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, DD.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, DD
      }(),
      nD = "undefined" !== typeof WeakMap ? new WeakMap : new kD,
      qD = function DD(JD) {
        if (!(this instanceof DD)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var FD = pD.getInstance(),
          kD = new fD(JD, FD, this);
        nD.set(this, kD)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(DD) {
      qD.prototype[DD] = function() {
        var JD;
        return (JD = nD.get(this))[DD].apply(JD, arguments)
      }
    }));
    const ID = "undefined" !== typeof UD.ResizeObserver ? UD.ResizeObserver : qD
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);