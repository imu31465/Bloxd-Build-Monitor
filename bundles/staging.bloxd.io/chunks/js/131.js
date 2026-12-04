export const id = 131;
export const ids = [131];
export const modules = {
  6729: (FF, cF, IF) => {
    function KF(FF) {
      return KF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, KF(FF)
    }
    Object.defineProperty(cF, "__esModule", {
      value: !0
    }), cF.default = void 0;
    var sF = GF(IF(1294)),
      AF = function(FF, cF) {
        if (!cF && FF && FF.__esModule) return FF;
        if (null === FF || "object" !== KF(FF) && "function" !== typeof FF) return {
          default: FF
        };
        var IF = rF(cF);
        if (IF && IF.has(FF)) return IF.get(FF);
        var sF = {},
          AF = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var uF in FF)
          if ("default" !== uF && Object.prototype.hasOwnProperty.call(FF, uF)) {
            var iF = AF ? Object.getOwnPropertyDescriptor(FF, uF) : null;
            iF && (iF.get || iF.set) ? Object.defineProperty(sF, uF, iF) : sF[uF] = FF[uF]
          } sF.default = FF, IF && IF.set(FF, sF);
        return sF
      }(IF(83)),
      uF = GF(IF(6678)),
      iF = GF(IF(6731)),
      bF = IF(6738),
      oF = IF(1490);

    function rF(FF) {
      if ("function" !== typeof WeakMap) return null;
      var cF = new WeakMap,
        IF = new WeakMap;
      return (rF = function(FF) {
        return FF ? IF : cF
      })(FF)
    }

    function GF(FF) {
      return FF && FF.__esModule ? FF : {
        default: FF
      }
    }

    function kF(FF, cF) {
      var IF = "undefined" !== typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
      if (!IF) {
        if (Array.isArray(FF) || (IF = function(FF, cF) {
            if (!FF) return;
            if ("string" === typeof FF) return QF(FF, cF);
            var IF = Object.prototype.toString.call(FF).slice(8, -1);
            "Object" === IF && FF.constructor && (IF = FF.constructor.name);
            if ("Map" === IF || "Set" === IF) return Array.from(FF);
            if ("Arguments" === IF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(IF)) return QF(FF, cF)
          }(FF)) || cF && FF && "number" === typeof FF.length) {
          IF && (FF = IF);
          var KF = 0,
            sF = function() {};
          return {
            s: sF,
            n: function() {
              return KF >= FF.length ? {
                done: !0
              } : {
                done: !1,
                value: FF[KF++]
              }
            },
            e: function(FF) {
              throw FF
            },
            f: sF
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var AF, uF = !0,
        iF = !1;
      return {
        s: function() {
          IF = IF.call(FF)
        },
        n: function() {
          var FF = IF.next();
          return uF = FF.done, FF
        },
        e: function(FF) {
          iF = !0, AF = FF
        },
        f: function() {
          try {
            uF || null == IF.return || IF.return()
          } finally {
            if (iF) throw AF
          }
        }
      }
    }

    function QF(FF, cF) {
      (null == cF || cF > FF.length) && (cF = FF.length);
      for (var IF = 0, KF = new Array(cF); IF < cF; IF++) KF[IF] = FF[IF];
      return KF
    }

    function YF(FF, cF) {
      for (var IF = 0; IF < cF.length; IF++) {
        var KF = cF[IF];
        KF.enumerable = KF.enumerable || !1, KF.configurable = !0, "value" in KF && (KF.writable = !0), Object.defineProperty(FF, KF.key, KF)
      }
    }

    function zF(FF, cF) {
      return zF = Object.setPrototypeOf || function(FF, cF) {
        return FF.__proto__ = cF, FF
      }, zF(FF, cF)
    }

    function BF(FF) {
      var cF = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (FF) {
          return !1
        }
      }();
      return function() {
        var IF, sF = SF(FF);
        if (cF) {
          var AF = SF(this).constructor;
          IF = Reflect.construct(sF, arguments, AF)
        } else IF = sF.apply(this, arguments);
        return function(FF, cF) {
          if (cF && ("object" === KF(cF) || "function" === typeof cF)) return cF;
          if (void 0 !== cF) throw new TypeError("Derived constructors may only return object or undefined");
          return JF(FF)
        }(this, IF)
      }
    }

    function JF(FF) {
      if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return FF
    }

    function SF(FF) {
      return SF = Object.setPrototypeOf ? Object.getPrototypeOf : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, SF(FF)
    }

    function VF(FF, cF, IF) {
      return cF in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }
    var tF = {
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
      RF = function(FF) {
        ! function(FF, cF) {
          if ("function" !== typeof cF && null !== cF) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(FF, "prototype", {
            value: Object.create(cF && cF.prototype, {
              constructor: {
                value: FF,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), cF && zF(FF, cF)
        }(uF, FF);
        var cF, IF, KF, AF = BF(uF);

        function uF(FF, cF) {
          var IF;
          return function(FF, cF) {
            if (!(FF instanceof cF)) throw new TypeError("Cannot call a class as a function")
          }(this, uF), VF(JF(IF = AF.call(this, FF, cF)), "handleFormat", (function(FF) {
            var cF = IF.props.format;
            return cF ? cF(FF) : FF
          })), VF(JF(IF), "handleUpdate", (function() {
            if (IF.slider) {
              var FF = IF.props.orientation,
                cF = (0, bF.capitalize)(tF.orientation[FF].dimension),
                KF = IF.slider["offset".concat(cF)],
                sF = IF.handle["offset".concat(cF)];
              IF.setState({
                limit: KF - sF,
                grab: sF / 2
              })
            }
          })), VF(JF(IF), "handleStart", (function(FF) {
            var cF = IF.props.onChangeStart;
            document.addEventListener("mousemove", IF.handleDrag), document.addEventListener("mouseup", IF.handleEnd), IF.setState({
              active: !0
            }, (function() {
              cF && cF(FF)
            }))
          })), VF(JF(IF), "handleDrag", (function(FF) {
            FF.stopPropagation();
            var cF = IF.props.onChange,
              KF = FF.target,
              sF = KF.className,
              AF = KF.classList,
              uF = KF.dataset;
            if (cF && "rangeslider__labels" !== sF) {
              var iF = IF.position(FF);
              AF && AF.contains("rangeslider__label-item") && uF.value && (iF = parseFloat(uF.value)), cF && cF(iF, FF)
            }
          })), VF(JF(IF), "handleEnd", (function(FF) {
            var cF = IF.props.onChangeComplete;
            IF.setState({
              active: !1
            }, (function() {
              cF && cF(FF)
            })), document.removeEventListener("mousemove", IF.handleDrag), document.removeEventListener("mouseup", IF.handleEnd)
          })), VF(JF(IF), "handleKeyDown", (function(FF) {
            FF.preventDefault();
            var cF, KF = FF.keyCode,
              sF = IF.props,
              AF = sF.value,
              uF = sF.min,
              iF = sF.max,
              bF = sF.step,
              oF = sF.onChange;
            switch (KF) {
              case 38:
              case 39:
                cF = AF + bF > iF ? iF : AF + bF, oF && oF(cF, FF);
                break;
              case 37:
              case 40:
                cF = AF - bF < uF ? uF : AF - bF, oF && oF(cF, FF)
            }
          })), VF(JF(IF), "getPositionFromValue", (function(FF) {
            var cF = IF.state.limit,
              KF = IF.props,
              sF = KF.min,
              AF = (FF - sF) / (KF.max - sF);
            return Math.round(AF * cF)
          })), VF(JF(IF), "getValueFromPosition", (function(FF) {
            var cF = IF.state.limit,
              KF = IF.props,
              sF = KF.orientation,
              AF = KF.min,
              uF = KF.max,
              iF = KF.step,
              oF = (0, bF.clamp)(FF, 0, cF) / (cF || 1),
              rF = iF * Math.round(oF * (uF - AF) / iF),
              GF = "horizontal" === sF ? rF + AF : uF - rF;
            return (0, bF.clamp)(GF, AF, uF)
          })), VF(JF(IF), "position", (function(FF) {
            var cF = IF.state.grab,
              KF = IF.props,
              sF = KF.orientation,
              AF = KF.reverse,
              uF = IF.slider,
              iF = tF.orientation[sF].coordinate,
              oF = AF ? tF.orientation[sF].reverseDirection : tF.orientation[sF].direction,
              rF = "client".concat((0, bF.capitalize)(iF)),
              GF = FF.touches ? FF.touches[0][rF] : FF[rF],
              kF = uF.getBoundingClientRect()[oF],
              QF = AF ? kF - GF - cF : GF - kF - cF;
            return IF.getValueFromPosition(QF)
          })), VF(JF(IF), "coordinates", (function(FF) {
            var cF = IF.state,
              KF = cF.limit,
              sF = cF.grab,
              AF = IF.props.orientation,
              uF = IF.getValueFromPosition(FF),
              iF = IF.getPositionFromValue(uF),
              bF = "horizontal" === AF ? iF + sF : iF;
            return {
              fill: "horizontal" === AF ? bF : KF - bF,
              handle: bF,
              label: bF
            }
          })), VF(JF(IF), "renderLabels", (function(FF) {
            return (0, oF.jsx)("ul", {
              ref: function(FF) {
                IF.labels = FF
              },
              className: (0, sF.default)("rangeslider__labels"),
              children: FF
            })
          })), IF.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, IF
        }
        return cF = uF, (IF = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new iF.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var FF = this,
              cF = this.props,
              IF = cF.value,
              KF = cF.orientation,
              AF = cF.className,
              uF = cF.tooltip,
              iF = cF.reverse,
              bF = cF.labels,
              rF = cF.min,
              GF = cF.max,
              QF = cF.handleLabel,
              YF = this.state.active,
              zF = tF.orientation[KF].dimension,
              BF = iF ? tF.orientation[KF].reverseDirection : tF.orientation[KF].direction,
              JF = this.getPositionFromValue(IF),
              SF = this.coordinates(JF),
              RF = VF({}, zF, "".concat(SF.fill, "px")),
              pF = VF({}, BF, "".concat(SF.handle, "px")),
              fF = uF && YF,
              MF = [],
              eF = Object.keys(bF);
            if (eF.length > 0) {
              var DF, LF = kF(eF = eF.sort((function(FF, cF) {
                return iF ? FF - cF : cF - FF
              })));
              try {
                for (LF.s(); !(DF = LF.n()).done;) {
                  var CF = DF.value,
                    xF = this.getPositionFromValue(CF),
                    aF = this.coordinates(xF),
                    qF = VF({}, BF, "".concat(aF.label, "px"));
                  MF.push((0, oF.jsx)("li", {
                    className: (0, sF.default)("rangeslider__label-item"),
                    "data-value": CF,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: qF,
                    children: this.props.labels[CF]
                  }, CF))
                }
              } catch (PF) {
                LF.e(PF)
              } finally {
                LF.f()
              }
            }
            return (0, oF.jsxs)("div", {
              ref: function(cF) {
                FF.slider = cF
              },
              className: (0, sF.default)("rangeslider", "rangeslider-".concat(KF), {
                "rangeslider-reverse": iF
              }, AF),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": rF,
              "aria-valuemax": GF,
              "aria-valuenow": IF,
              "aria-orientation": KF,
              children: [(0, oF.jsx)("div", {
                className: "rangeslider__fill",
                style: RF
              }), (0, oF.jsxs)("div", {
                ref: function(cF) {
                  FF.handle = cF
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: pF,
                tabIndex: 0,
                children: [fF && (0, oF.jsx)("div", {
                  ref: function(cF) {
                    FF.tooltip = cF
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, oF.jsx)("span", {
                    children: this.handleFormat(IF)
                  })
                }), (0, oF.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: QF
                })]
              }), bF && this.renderLabels(MF)]
            })
          }
        }]) && YF(cF.prototype, IF), KF && YF(cF, KF), Object.defineProperty(cF, "prototype", {
          writable: !1
        }), uF
      }(AF.Component);
    VF(RF, "propTypes", {
      min: uF.default.number,
      max: uF.default.number,
      step: uF.default.number,
      value: uF.default.number,
      orientation: uF.default.string,
      tooltip: uF.default.bool,
      reverse: uF.default.bool,
      labels: uF.default.object,
      handleLabel: uF.default.string,
      format: uF.default.func,
      onChangeStart: uF.default.func,
      onChange: uF.default.func,
      onChangeComplete: uF.default.func
    }), VF(RF, "defaultProps", {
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
    var pF = RF;
    cF.default = pF
  },
  6722: (FF, cF, IF) => {
    var KF;
    cF.e = void 0;
    var sF = ((KF = IF(6729)) && KF.__esModule ? KF : {
      default: KF
    }).default;
    cF.e = sF
  },
  6738: (FF, cF) => {
    Object.defineProperty(cF, "__esModule", {
      value: !0
    }), cF.capitalize = function(FF) {
      return FF.charAt(0).toUpperCase() + FF.substr(1)
    }, cF.clamp = function(FF, cF, IF) {
      return Math.min(Math.max(FF, cF), IF)
    }
  },
  6683: (FF, cF, IF) => {
    var KF = IF(6690);

    function sF() {}

    function AF() {}
    AF.resetWarningCache = sF, FF.exports = function() {
      function FF(FF, cF, IF, sF, AF, uF) {
        if (uF !== KF) {
          var iF = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw iF.name = "Invariant Violation", iF
        }
      }

      function cF() {
        return FF
      }
      FF.isRequired = FF;
      var IF = {
        array: FF,
        bigint: FF,
        bool: FF,
        func: FF,
        number: FF,
        object: FF,
        string: FF,
        symbol: FF,
        any: FF,
        arrayOf: cF,
        element: FF,
        elementType: FF,
        instanceOf: cF,
        node: FF,
        objectOf: cF,
        oneOf: cF,
        oneOfType: cF,
        shape: cF,
        exact: cF,
        checkPropTypes: AF,
        resetWarningCache: sF
      };
      return IF.PropTypes = IF, IF
    }
  },
  6678: (FF, cF, IF) => {
    FF.exports = IF(6683)()
  },
  6690: FF => {
    FF.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  6731: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => MF
    });
    var KF = function() {
        if ("undefined" !== typeof Map) return Map;

        function FF(FF, cF) {
          var IF = -1;
          return FF.some((function(FF, KF) {
            return FF[0] === cF && (IF = KF, !0)
          })), IF
        }
        return function() {
          function cF() {
            this.__entries__ = []
          }
          return Object.defineProperty(cF.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), cF.prototype.get = function(cF) {
            var IF = FF(this.__entries__, cF),
              KF = this.__entries__[IF];
            return KF && KF[1]
          }, cF.prototype.set = function(cF, IF) {
            var KF = FF(this.__entries__, cF);
            ~KF ? this.__entries__[KF][1] = IF : this.__entries__.push([cF, IF])
          }, cF.prototype.delete = function(cF) {
            var IF = this.__entries__,
              KF = FF(IF, cF);
            ~KF && IF.splice(KF, 1)
          }, cF.prototype.has = function(cF) {
            return !!~FF(this.__entries__, cF)
          }, cF.prototype.clear = function() {
            this.__entries__.splice(0)
          }, cF.prototype.forEach = function(FF, cF) {
            void 0 === cF && (cF = null);
            for (var IF = 0, KF = this.__entries__; IF < KF.length; IF++) {
              var sF = KF[IF];
              FF.call(cF, sF[1], sF[0])
            }
          }, cF
        }()
      }(),
      sF = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      AF = "undefined" !== typeof IF.g && IF.g.Math === Math ? IF.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      uF = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(AF) : function(FF) {
        return setTimeout((function() {
          return FF(Date.now())
        }), 1e3 / 60)
      };
    var iF = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      bF = "undefined" !== typeof MutationObserver,
      oF = function() {
        function FF() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(FF, cF) {
            var IF = !1,
              KF = !1,
              sF = 0;

            function AF() {
              IF && (IF = !1, FF()), KF && bF()
            }

            function iF() {
              uF(AF)
            }

            function bF() {
              var FF = Date.now();
              if (IF) {
                if (FF - sF < 2) return;
                KF = !0
              } else IF = !0, KF = !1, setTimeout(iF, cF);
              sF = FF
            }
            return bF
          }(this.refresh.bind(this), 20)
        }
        return FF.prototype.addObserver = function(FF) {
          ~this.observers_.indexOf(FF) || this.observers_.push(FF), this.connected_ || this.connect_()
        }, FF.prototype.removeObserver = function(FF) {
          var cF = this.observers_,
            IF = cF.indexOf(FF);
          ~IF && cF.splice(IF, 1), !cF.length && this.connected_ && this.disconnect_()
        }, FF.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, FF.prototype.updateObservers_ = function() {
          var FF = this.observers_.filter((function(FF) {
            return FF.gatherActive(), FF.hasActive()
          }));
          return FF.forEach((function(FF) {
            return FF.broadcastActive()
          })), FF.length > 0
        }, FF.prototype.connect_ = function() {
          sF && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), bF ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, FF.prototype.disconnect_ = function() {
          sF && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, FF.prototype.onTransitionEnd_ = function(FF) {
          var cF = FF.propertyName,
            IF = void 0 === cF ? "" : cF;
          iF.some((function(FF) {
            return !!~IF.indexOf(FF)
          })) && this.refresh()
        }, FF.getInstance = function() {
          return this.instance_ || (this.instance_ = new FF), this.instance_
        }, FF.instance_ = null, FF
      }(),
      rF = function(FF, cF) {
        for (var IF = 0, KF = Object.keys(cF); IF < KF.length; IF++) {
          var sF = KF[IF];
          Object.defineProperty(FF, sF, {
            value: cF[sF],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return FF
      },
      GF = function(FF) {
        return FF && FF.ownerDocument && FF.ownerDocument.defaultView || AF
      },
      kF = SF(0, 0, 0, 0);

    function QF(FF) {
      return parseFloat(FF) || 0
    }

    function YF(FF) {
      for (var cF = [], IF = 1; IF < arguments.length; IF++) cF[IF - 1] = arguments[IF];
      return cF.reduce((function(cF, IF) {
        return cF + QF(FF["border-" + IF + "-width"])
      }), 0)
    }

    function zF(FF) {
      var cF = FF.clientWidth,
        IF = FF.clientHeight;
      if (!cF && !IF) return kF;
      var KF = GF(FF).getComputedStyle(FF),
        sF = function(FF) {
          for (var cF = {}, IF = 0, KF = ["top", "right", "bottom", "left"]; IF < KF.length; IF++) {
            var sF = KF[IF],
              AF = FF["padding-" + sF];
            cF[sF] = QF(AF)
          }
          return cF
        }(KF),
        AF = sF.left + sF.right,
        uF = sF.top + sF.bottom,
        iF = QF(KF.width),
        bF = QF(KF.height);
      if ("border-box" === KF.boxSizing && (Math.round(iF + AF) !== cF && (iF -= YF(KF, "left", "right") + AF), Math.round(bF + uF) !== IF && (bF -= YF(KF, "top", "bottom") + uF)), ! function(FF) {
          return FF === GF(FF).document.documentElement
        }(FF)) {
        var oF = Math.round(iF + AF) - cF,
          rF = Math.round(bF + uF) - IF;
        1 !== Math.abs(oF) && (iF -= oF), 1 !== Math.abs(rF) && (bF -= rF)
      }
      return SF(sF.left, sF.top, iF, bF)
    }
    var BF = "undefined" !== typeof SVGGraphicsElement ? function(FF) {
      return FF instanceof GF(FF).SVGGraphicsElement
    } : function(FF) {
      return FF instanceof GF(FF).SVGElement && "function" === typeof FF.getBBox
    };

    function JF(FF) {
      return sF ? BF(FF) ? function(FF) {
        var cF = FF.getBBox();
        return SF(0, 0, cF.width, cF.height)
      }(FF) : zF(FF) : kF
    }

    function SF(FF, cF, IF, KF) {
      return {
        x: FF,
        y: cF,
        width: IF,
        height: KF
      }
    }
    var VF = function() {
        function FF(FF) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = SF(0, 0, 0, 0), this.target = FF
        }
        return FF.prototype.isActive = function() {
          var FF = JF(this.target);
          return this.contentRect_ = FF, FF.width !== this.broadcastWidth || FF.height !== this.broadcastHeight
        }, FF.prototype.broadcastRect = function() {
          var FF = this.contentRect_;
          return this.broadcastWidth = FF.width, this.broadcastHeight = FF.height, FF
        }, FF
      }(),
      tF = function(FF, cF) {
        var IF = function(FF) {
          var cF = FF.x,
            IF = FF.y,
            KF = FF.width,
            sF = FF.height,
            AF = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            uF = Object.create(AF.prototype);
          return rF(uF, {
            x: cF,
            y: IF,
            width: KF,
            height: sF,
            top: IF,
            right: cF + KF,
            bottom: sF + IF,
            left: cF
          }), uF
        }(cF);
        rF(this, {
          target: FF,
          contentRect: IF
        })
      },
      RF = function() {
        function FF(FF, cF, IF) {
          if (this.activeObservations_ = [], this.observations_ = new KF, "function" !== typeof FF) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = FF, this.controller_ = cF, this.callbackCtx_ = IF
        }
        return FF.prototype.observe = function(FF) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(FF instanceof GF(FF).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var cF = this.observations_;
            cF.has(FF) || (cF.set(FF, new VF(FF)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, FF.prototype.unobserve = function(FF) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(FF instanceof GF(FF).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var cF = this.observations_;
            cF.has(FF) && (cF.delete(FF), cF.size || this.controller_.removeObserver(this))
          }
        }, FF.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, FF.prototype.gatherActive = function() {
          var FF = this;
          this.clearActive(), this.observations_.forEach((function(cF) {
            cF.isActive() && FF.activeObservations_.push(cF)
          }))
        }, FF.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var FF = this.callbackCtx_,
              cF = this.activeObservations_.map((function(FF) {
                return new tF(FF.target, FF.broadcastRect())
              }));
            this.callback_.call(FF, cF, FF), this.clearActive()
          }
        }, FF.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, FF.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, FF
      }(),
      pF = "undefined" !== typeof WeakMap ? new WeakMap : new KF,
      fF = function FF(cF) {
        if (!(this instanceof FF)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var IF = oF.getInstance(),
          KF = new RF(cF, IF, this);
        pF.set(this, KF)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(FF) {
      fF.prototype[FF] = function() {
        var cF;
        return (cF = pF.get(this))[FF].apply(cF, arguments)
      }
    }));
    const MF = "undefined" !== typeof AF.ResizeObserver ? AF.ResizeObserver : fF
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);