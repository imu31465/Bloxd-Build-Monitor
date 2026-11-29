export const id = 129;
export const ids = [129];
export const modules = {
  5884: (XX, RX, CX) => {
    function fX(XX) {
      return fX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, fX(XX)
    }
    Object.defineProperty(RX, "__esModule", {
      value: !0
    }), RX.default = void 0;
    var aX = dX(CX(1189)),
      nX = function(XX, RX) {
        if (!RX && XX && XX.__esModule) return XX;
        if (null === XX || "object" !== fX(XX) && "function" !== typeof XX) return {
          default: XX
        };
        var CX = cX(RX);
        if (CX && CX.has(XX)) return CX.get(XX);
        var aX = {},
          nX = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var AX in XX)
          if ("default" !== AX && Object.prototype.hasOwnProperty.call(XX, AX)) {
            var oX = nX ? Object.getOwnPropertyDescriptor(XX, AX) : null;
            oX && (oX.get || oX.set) ? Object.defineProperty(aX, AX, oX) : aX[AX] = XX[AX]
          } aX.default = XX, CX && CX.set(XX, aX);
        return aX
      }(CX(58)),
      AX = dX(CX(5827)),
      oX = dX(CX(5891)),
      iX = CX(5897),
      LX = CX(1373);

    function cX(XX) {
      if ("function" !== typeof WeakMap) return null;
      var RX = new WeakMap,
        CX = new WeakMap;
      return (cX = function(XX) {
        return XX ? CX : RX
      })(XX)
    }

    function dX(XX) {
      return XX && XX.__esModule ? XX : {
        default: XX
      }
    }

    function hX(XX, RX) {
      var CX = "undefined" !== typeof Symbol && XX[Symbol.iterator] || XX["@@iterator"];
      if (!CX) {
        if (Array.isArray(XX) || (CX = function(XX, RX) {
            if (!XX) return;
            if ("string" === typeof XX) return PX(XX, RX);
            var CX = Object.prototype.toString.call(XX).slice(8, -1);
            "Object" === CX && XX.constructor && (CX = XX.constructor.name);
            if ("Map" === CX || "Set" === CX) return Array.from(XX);
            if ("Arguments" === CX || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(CX)) return PX(XX, RX)
          }(XX)) || RX && XX && "number" === typeof XX.length) {
          CX && (XX = CX);
          var fX = 0,
            aX = function() {};
          return {
            s: aX,
            n: function() {
              return fX >= XX.length ? {
                done: !0
              } : {
                done: !1,
                value: XX[fX++]
              }
            },
            e: function(XX) {
              throw XX
            },
            f: aX
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var nX, AX = !0,
        oX = !1;
      return {
        s: function() {
          CX = CX.call(XX)
        },
        n: function() {
          var XX = CX.next();
          return AX = XX.done, XX
        },
        e: function(XX) {
          oX = !0, nX = XX
        },
        f: function() {
          try {
            AX || null == CX.return || CX.return()
          } finally {
            if (oX) throw nX
          }
        }
      }
    }

    function PX(XX, RX) {
      (null == RX || RX > XX.length) && (RX = XX.length);
      for (var CX = 0, fX = new Array(RX); CX < RX; CX++) fX[CX] = XX[CX];
      return fX
    }

    function GX(XX, RX) {
      for (var CX = 0; CX < RX.length; CX++) {
        var fX = RX[CX];
        fX.enumerable = fX.enumerable || !1, fX.configurable = !0, "value" in fX && (fX.writable = !0), Object.defineProperty(XX, fX.key, fX)
      }
    }

    function NX(XX, RX) {
      return NX = Object.setPrototypeOf || function(XX, RX) {
        return XX.__proto__ = RX, XX
      }, NX(XX, RX)
    }

    function eX(XX) {
      var RX = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (XX) {
          return !1
        }
      }();
      return function() {
        var CX, aX = QX(XX);
        if (RX) {
          var nX = QX(this).constructor;
          CX = Reflect.construct(aX, arguments, nX)
        } else CX = aX.apply(this, arguments);
        return function(XX, RX) {
          if (RX && ("object" === fX(RX) || "function" === typeof RX)) return RX;
          if (void 0 !== RX) throw new TypeError("Derived constructors may only return object or undefined");
          return bX(XX)
        }(this, CX)
      }
    }

    function bX(XX) {
      if (void 0 === XX) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return XX
    }

    function QX(XX) {
      return QX = Object.setPrototypeOf ? Object.getPrototypeOf : function(XX) {
        return XX.__proto__ || Object.getPrototypeOf(XX)
      }, QX(XX)
    }

    function TX(XX, RX, CX) {
      return RX in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }
    var uX = {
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
      jX = function(XX) {
        ! function(XX, RX) {
          if ("function" !== typeof RX && null !== RX) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(XX, "prototype", {
            value: Object.create(RX && RX.prototype, {
              constructor: {
                value: XX,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), RX && NX(XX, RX)
        }(AX, XX);
        var RX, CX, fX, nX = eX(AX);

        function AX(XX, RX) {
          var CX;
          return function(XX, RX) {
            if (!(XX instanceof RX)) throw new TypeError("Cannot call a class as a function")
          }(this, AX), TX(bX(CX = nX.call(this, XX, RX)), "handleFormat", (function(XX) {
            var RX = CX.props.format;
            return RX ? RX(XX) : XX
          })), TX(bX(CX), "handleUpdate", (function() {
            if (CX.slider) {
              var XX = CX.props.orientation,
                RX = (0, iX.capitalize)(uX.orientation[XX].dimension),
                fX = CX.slider["offset".concat(RX)],
                aX = CX.handle["offset".concat(RX)];
              CX.setState({
                limit: fX - aX,
                grab: aX / 2
              })
            }
          })), TX(bX(CX), "handleStart", (function(XX) {
            var RX = CX.props.onChangeStart;
            document.addEventListener("mousemove", CX.handleDrag), document.addEventListener("mouseup", CX.handleEnd), CX.setState({
              active: !0
            }, (function() {
              RX && RX(XX)
            }))
          })), TX(bX(CX), "handleDrag", (function(XX) {
            XX.stopPropagation();
            var RX = CX.props.onChange,
              fX = XX.target,
              aX = fX.className,
              nX = fX.classList,
              AX = fX.dataset;
            if (RX && "rangeslider__labels" !== aX) {
              var oX = CX.position(XX);
              nX && nX.contains("rangeslider__label-item") && AX.value && (oX = parseFloat(AX.value)), RX && RX(oX, XX)
            }
          })), TX(bX(CX), "handleEnd", (function(XX) {
            var RX = CX.props.onChangeComplete;
            CX.setState({
              active: !1
            }, (function() {
              RX && RX(XX)
            })), document.removeEventListener("mousemove", CX.handleDrag), document.removeEventListener("mouseup", CX.handleEnd)
          })), TX(bX(CX), "handleKeyDown", (function(XX) {
            XX.preventDefault();
            var RX, fX = XX.keyCode,
              aX = CX.props,
              nX = aX.value,
              AX = aX.min,
              oX = aX.max,
              iX = aX.step,
              LX = aX.onChange;
            switch (fX) {
              case 38:
              case 39:
                RX = nX + iX > oX ? oX : nX + iX, LX && LX(RX, XX);
                break;
              case 37:
              case 40:
                RX = nX - iX < AX ? AX : nX - iX, LX && LX(RX, XX)
            }
          })), TX(bX(CX), "getPositionFromValue", (function(XX) {
            var RX = CX.state.limit,
              fX = CX.props,
              aX = fX.min,
              nX = (XX - aX) / (fX.max - aX);
            return Math.round(nX * RX)
          })), TX(bX(CX), "getValueFromPosition", (function(XX) {
            var RX = CX.state.limit,
              fX = CX.props,
              aX = fX.orientation,
              nX = fX.min,
              AX = fX.max,
              oX = fX.step,
              LX = (0, iX.clamp)(XX, 0, RX) / (RX || 1),
              cX = oX * Math.round(LX * (AX - nX) / oX),
              dX = "horizontal" === aX ? cX + nX : AX - cX;
            return (0, iX.clamp)(dX, nX, AX)
          })), TX(bX(CX), "position", (function(XX) {
            var RX = CX.state.grab,
              fX = CX.props,
              aX = fX.orientation,
              nX = fX.reverse,
              AX = CX.slider,
              oX = uX.orientation[aX].coordinate,
              LX = nX ? uX.orientation[aX].reverseDirection : uX.orientation[aX].direction,
              cX = "client".concat((0, iX.capitalize)(oX)),
              dX = XX.touches ? XX.touches[0][cX] : XX[cX],
              hX = AX.getBoundingClientRect()[LX],
              PX = nX ? hX - dX - RX : dX - hX - RX;
            return CX.getValueFromPosition(PX)
          })), TX(bX(CX), "coordinates", (function(XX) {
            var RX = CX.state,
              fX = RX.limit,
              aX = RX.grab,
              nX = CX.props.orientation,
              AX = CX.getValueFromPosition(XX),
              oX = CX.getPositionFromValue(AX),
              iX = "horizontal" === nX ? oX + aX : oX;
            return {
              fill: "horizontal" === nX ? iX : fX - iX,
              handle: iX,
              label: iX
            }
          })), TX(bX(CX), "renderLabels", (function(XX) {
            return (0, LX.jsx)("ul", {
              ref: function(XX) {
                CX.labels = XX
              },
              className: (0, aX.default)("rangeslider__labels"),
              children: XX
            })
          })), CX.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, CX
        }
        return RX = AX, (CX = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new oX.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var XX = this,
              RX = this.props,
              CX = RX.value,
              fX = RX.orientation,
              nX = RX.className,
              AX = RX.tooltip,
              oX = RX.reverse,
              iX = RX.labels,
              cX = RX.min,
              dX = RX.max,
              PX = RX.handleLabel,
              GX = this.state.active,
              NX = uX.orientation[fX].dimension,
              eX = oX ? uX.orientation[fX].reverseDirection : uX.orientation[fX].direction,
              bX = this.getPositionFromValue(CX),
              QX = this.coordinates(bX),
              jX = TX({}, NX, "".concat(QX.fill, "px")),
              SX = TX({}, eX, "".concat(QX.handle, "px")),
              zX = AX && GX,
              WX = [],
              ZX = Object.keys(iX);
            if (ZX.length > 0) {
              var JX, pX = hX(ZX = ZX.sort((function(XX, RX) {
                return oX ? XX - RX : RX - XX
              })));
              try {
                for (pX.s(); !(JX = pX.n()).done;) {
                  var BX = JX.value,
                    VX = this.getPositionFromValue(BX),
                    MX = this.coordinates(VX),
                    UX = TX({}, eX, "".concat(MX.label, "px"));
                  WX.push((0, LX.jsx)("li", {
                    className: (0, aX.default)("rangeslider__label-item"),
                    "data-value": BX,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: UX,
                    children: this.props.labels[BX]
                  }, BX))
                }
              } catch (FX) {
                pX.e(FX)
              } finally {
                pX.f()
              }
            }
            return (0, LX.jsxs)("div", {
              ref: function(RX) {
                XX.slider = RX
              },
              className: (0, aX.default)("rangeslider", "rangeslider-".concat(fX), {
                "rangeslider-reverse": oX
              }, nX),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": cX,
              "aria-valuemax": dX,
              "aria-valuenow": CX,
              "aria-orientation": fX,
              children: [(0, LX.jsx)("div", {
                className: "rangeslider__fill",
                style: jX
              }), (0, LX.jsxs)("div", {
                ref: function(RX) {
                  XX.handle = RX
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: SX,
                tabIndex: 0,
                children: [zX && (0, LX.jsx)("div", {
                  ref: function(RX) {
                    XX.tooltip = RX
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, LX.jsx)("span", {
                    children: this.handleFormat(CX)
                  })
                }), (0, LX.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: PX
                })]
              }), iX && this.renderLabels(WX)]
            })
          }
        }]) && GX(RX.prototype, CX), fX && GX(RX, fX), Object.defineProperty(RX, "prototype", {
          writable: !1
        }), AX
      }(nX.Component);
    TX(jX, "propTypes", {
      min: AX.default.number,
      max: AX.default.number,
      step: AX.default.number,
      value: AX.default.number,
      orientation: AX.default.string,
      tooltip: AX.default.bool,
      reverse: AX.default.bool,
      labels: AX.default.object,
      handleLabel: AX.default.string,
      format: AX.default.func,
      onChangeStart: AX.default.func,
      onChange: AX.default.func,
      onChangeComplete: AX.default.func
    }), TX(jX, "defaultProps", {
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
    var SX = jX;
    RX.default = SX
  },
  5878: (XX, RX, CX) => {
    var fX;
    RX.c = void 0;
    var aX = ((fX = CX(5884)) && fX.__esModule ? fX : {
      default: fX
    }).default;
    RX.c = aX
  },
  5897: (XX, RX) => {
    Object.defineProperty(RX, "__esModule", {
      value: !0
    }), RX.capitalize = function(XX) {
      return XX.charAt(0).toUpperCase() + XX.substr(1)
    }, RX.clamp = function(XX, RX, CX) {
      return Math.min(Math.max(XX, RX), CX)
    }
  },
  5836: (XX, RX, CX) => {
    var fX = CX(5843);

    function aX() {}

    function nX() {}
    nX.resetWarningCache = aX, XX.exports = function() {
      function XX(XX, RX, CX, aX, nX, AX) {
        if (AX !== fX) {
          var oX = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw oX.name = "Invariant Violation", oX
        }
      }

      function RX() {
        return XX
      }
      XX.isRequired = XX;
      var CX = {
        array: XX,
        bigint: XX,
        bool: XX,
        func: XX,
        number: XX,
        object: XX,
        string: XX,
        symbol: XX,
        any: XX,
        arrayOf: RX,
        element: XX,
        elementType: XX,
        instanceOf: RX,
        node: XX,
        objectOf: RX,
        oneOf: RX,
        oneOfType: RX,
        shape: RX,
        exact: RX,
        checkPropTypes: nX,
        resetWarningCache: aX
      };
      return CX.PropTypes = CX, CX
    }
  },
  5827: (XX, RX, CX) => {
    XX.exports = CX(5836)()
  },
  5843: XX => {
    XX.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  5891: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => WX
    });
    var fX = function() {
        if ("undefined" !== typeof Map) return Map;

        function XX(XX, RX) {
          var CX = -1;
          return XX.some((function(XX, fX) {
            return XX[0] === RX && (CX = fX, !0)
          })), CX
        }
        return function() {
          function RX() {
            this.__entries__ = []
          }
          return Object.defineProperty(RX.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), RX.prototype.get = function(RX) {
            var CX = XX(this.__entries__, RX),
              fX = this.__entries__[CX];
            return fX && fX[1]
          }, RX.prototype.set = function(RX, CX) {
            var fX = XX(this.__entries__, RX);
            ~fX ? this.__entries__[fX][1] = CX : this.__entries__.push([RX, CX])
          }, RX.prototype.delete = function(RX) {
            var CX = this.__entries__,
              fX = XX(CX, RX);
            ~fX && CX.splice(fX, 1)
          }, RX.prototype.has = function(RX) {
            return !!~XX(this.__entries__, RX)
          }, RX.prototype.clear = function() {
            this.__entries__.splice(0)
          }, RX.prototype.forEach = function(XX, RX) {
            void 0 === RX && (RX = null);
            for (var CX = 0, fX = this.__entries__; CX < fX.length; CX++) {
              var aX = fX[CX];
              XX.call(RX, aX[1], aX[0])
            }
          }, RX
        }()
      }(),
      aX = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      nX = "undefined" !== typeof CX.g && CX.g.Math === Math ? CX.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      AX = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(nX) : function(XX) {
        return setTimeout((function() {
          return XX(Date.now())
        }), 1e3 / 60)
      };
    var oX = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      iX = "undefined" !== typeof MutationObserver,
      LX = function() {
        function XX() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(XX, RX) {
            var CX = !1,
              fX = !1,
              aX = 0;

            function nX() {
              CX && (CX = !1, XX()), fX && iX()
            }

            function oX() {
              AX(nX)
            }

            function iX() {
              var XX = Date.now();
              if (CX) {
                if (XX - aX < 2) return;
                fX = !0
              } else CX = !0, fX = !1, setTimeout(oX, RX);
              aX = XX
            }
            return iX
          }(this.refresh.bind(this), 20)
        }
        return XX.prototype.addObserver = function(XX) {
          ~this.observers_.indexOf(XX) || this.observers_.push(XX), this.connected_ || this.connect_()
        }, XX.prototype.removeObserver = function(XX) {
          var RX = this.observers_,
            CX = RX.indexOf(XX);
          ~CX && RX.splice(CX, 1), !RX.length && this.connected_ && this.disconnect_()
        }, XX.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, XX.prototype.updateObservers_ = function() {
          var XX = this.observers_.filter((function(XX) {
            return XX.gatherActive(), XX.hasActive()
          }));
          return XX.forEach((function(XX) {
            return XX.broadcastActive()
          })), XX.length > 0
        }, XX.prototype.connect_ = function() {
          aX && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), iX ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, XX.prototype.disconnect_ = function() {
          aX && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, XX.prototype.onTransitionEnd_ = function(XX) {
          var RX = XX.propertyName,
            CX = void 0 === RX ? "" : RX;
          oX.some((function(XX) {
            return !!~CX.indexOf(XX)
          })) && this.refresh()
        }, XX.getInstance = function() {
          return this.instance_ || (this.instance_ = new XX), this.instance_
        }, XX.instance_ = null, XX
      }(),
      cX = function(XX, RX) {
        for (var CX = 0, fX = Object.keys(RX); CX < fX.length; CX++) {
          var aX = fX[CX];
          Object.defineProperty(XX, aX, {
            value: RX[aX],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return XX
      },
      dX = function(XX) {
        return XX && XX.ownerDocument && XX.ownerDocument.defaultView || nX
      },
      hX = QX(0, 0, 0, 0);

    function PX(XX) {
      return parseFloat(XX) || 0
    }

    function GX(XX) {
      for (var RX = [], CX = 1; CX < arguments.length; CX++) RX[CX - 1] = arguments[CX];
      return RX.reduce((function(RX, CX) {
        return RX + PX(XX["border-" + CX + "-width"])
      }), 0)
    }

    function NX(XX) {
      var RX = XX.clientWidth,
        CX = XX.clientHeight;
      if (!RX && !CX) return hX;
      var fX = dX(XX).getComputedStyle(XX),
        aX = function(XX) {
          for (var RX = {}, CX = 0, fX = ["top", "right", "bottom", "left"]; CX < fX.length; CX++) {
            var aX = fX[CX],
              nX = XX["padding-" + aX];
            RX[aX] = PX(nX)
          }
          return RX
        }(fX),
        nX = aX.left + aX.right,
        AX = aX.top + aX.bottom,
        oX = PX(fX.width),
        iX = PX(fX.height);
      if ("border-box" === fX.boxSizing && (Math.round(oX + nX) !== RX && (oX -= GX(fX, "left", "right") + nX), Math.round(iX + AX) !== CX && (iX -= GX(fX, "top", "bottom") + AX)), ! function(XX) {
          return XX === dX(XX).document.documentElement
        }(XX)) {
        var LX = Math.round(oX + nX) - RX,
          cX = Math.round(iX + AX) - CX;
        1 !== Math.abs(LX) && (oX -= LX), 1 !== Math.abs(cX) && (iX -= cX)
      }
      return QX(aX.left, aX.top, oX, iX)
    }
    var eX = "undefined" !== typeof SVGGraphicsElement ? function(XX) {
      return XX instanceof dX(XX).SVGGraphicsElement
    } : function(XX) {
      return XX instanceof dX(XX).SVGElement && "function" === typeof XX.getBBox
    };

    function bX(XX) {
      return aX ? eX(XX) ? function(XX) {
        var RX = XX.getBBox();
        return QX(0, 0, RX.width, RX.height)
      }(XX) : NX(XX) : hX
    }

    function QX(XX, RX, CX, fX) {
      return {
        x: XX,
        y: RX,
        width: CX,
        height: fX
      }
    }
    var TX = function() {
        function XX(XX) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = QX(0, 0, 0, 0), this.target = XX
        }
        return XX.prototype.isActive = function() {
          var XX = bX(this.target);
          return this.contentRect_ = XX, XX.width !== this.broadcastWidth || XX.height !== this.broadcastHeight
        }, XX.prototype.broadcastRect = function() {
          var XX = this.contentRect_;
          return this.broadcastWidth = XX.width, this.broadcastHeight = XX.height, XX
        }, XX
      }(),
      uX = function(XX, RX) {
        var CX = function(XX) {
          var RX = XX.x,
            CX = XX.y,
            fX = XX.width,
            aX = XX.height,
            nX = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            AX = Object.create(nX.prototype);
          return cX(AX, {
            x: RX,
            y: CX,
            width: fX,
            height: aX,
            top: CX,
            right: RX + fX,
            bottom: aX + CX,
            left: RX
          }), AX
        }(RX);
        cX(this, {
          target: XX,
          contentRect: CX
        })
      },
      jX = function() {
        function XX(XX, RX, CX) {
          if (this.activeObservations_ = [], this.observations_ = new fX, "function" !== typeof XX) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = XX, this.controller_ = RX, this.callbackCtx_ = CX
        }
        return XX.prototype.observe = function(XX) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(XX instanceof dX(XX).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var RX = this.observations_;
            RX.has(XX) || (RX.set(XX, new TX(XX)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, XX.prototype.unobserve = function(XX) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(XX instanceof dX(XX).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var RX = this.observations_;
            RX.has(XX) && (RX.delete(XX), RX.size || this.controller_.removeObserver(this))
          }
        }, XX.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, XX.prototype.gatherActive = function() {
          var XX = this;
          this.clearActive(), this.observations_.forEach((function(RX) {
            RX.isActive() && XX.activeObservations_.push(RX)
          }))
        }, XX.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var XX = this.callbackCtx_,
              RX = this.activeObservations_.map((function(XX) {
                return new uX(XX.target, XX.broadcastRect())
              }));
            this.callback_.call(XX, RX, XX), this.clearActive()
          }
        }, XX.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, XX.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, XX
      }(),
      SX = "undefined" !== typeof WeakMap ? new WeakMap : new fX,
      zX = function XX(RX) {
        if (!(this instanceof XX)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var CX = LX.getInstance(),
          fX = new jX(RX, CX, this);
        SX.set(this, fX)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(XX) {
      zX.prototype[XX] = function() {
        var RX;
        return (RX = SX.get(this))[XX].apply(RX, arguments)
      }
    }));
    const WX = "undefined" !== typeof nX.ResizeObserver ? nX.ResizeObserver : zX
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);