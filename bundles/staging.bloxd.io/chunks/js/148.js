export const id = 148;
export const ids = [148];
export const modules = {
  9236: (OO, yO, EO) => {
    function kO(OO) {
      return kO = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(OO) {
        return typeof OO
      } : function(OO) {
        return OO && "function" == typeof Symbol && OO.constructor === Symbol && OO !== Symbol.prototype ? "symbol" : typeof OO
      }, kO(OO)
    }
    Object.defineProperty(yO, "__esModule", {
      value: !0
    }), yO.default = void 0;
    var LO = hO(EO(1230)),
      zO = function(OO, yO) {
        if (!yO && OO && OO.__esModule) return OO;
        if (null === OO || "object" !== kO(OO) && "function" !== typeof OO) return {
          default: OO
        };
        var EO = QO(yO);
        if (EO && EO.has(OO)) return EO.get(OO);
        var LO = {},
          zO = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var nO in OO)
          if ("default" !== nO && Object.prototype.hasOwnProperty.call(OO, nO)) {
            var dO = zO ? Object.getOwnPropertyDescriptor(OO, nO) : null;
            dO && (dO.get || dO.set) ? Object.defineProperty(LO, nO, dO) : LO[nO] = OO[nO]
          } LO.default = OO, EO && EO.set(OO, LO);
        return LO
      }(EO(58)),
      nO = hO(EO(7444)),
      dO = hO(EO(9242)),
      BO = EO(9249),
      HO = EO(1265);

    function QO(OO) {
      if ("function" !== typeof WeakMap) return null;
      var yO = new WeakMap,
        EO = new WeakMap;
      return (QO = function(OO) {
        return OO ? EO : yO
      })(OO)
    }

    function hO(OO) {
      return OO && OO.__esModule ? OO : {
        default: OO
      }
    }

    function VO(OO, yO) {
      var EO = "undefined" !== typeof Symbol && OO[Symbol.iterator] || OO["@@iterator"];
      if (!EO) {
        if (Array.isArray(OO) || (EO = function(OO, yO) {
            if (!OO) return;
            if ("string" === typeof OO) return tO(OO, yO);
            var EO = Object.prototype.toString.call(OO).slice(8, -1);
            "Object" === EO && OO.constructor && (EO = OO.constructor.name);
            if ("Map" === EO || "Set" === EO) return Array.from(OO);
            if ("Arguments" === EO || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(EO)) return tO(OO, yO)
          }(OO)) || yO && OO && "number" === typeof OO.length) {
          EO && (OO = EO);
          var kO = 0,
            LO = function() {};
          return {
            s: LO,
            n: function() {
              return kO >= OO.length ? {
                done: !0
              } : {
                done: !1,
                value: OO[kO++]
              }
            },
            e: function(OO) {
              throw OO
            },
            f: LO
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var zO, nO = !0,
        dO = !1;
      return {
        s: function() {
          EO = EO.call(OO)
        },
        n: function() {
          var OO = EO.next();
          return nO = OO.done, OO
        },
        e: function(OO) {
          dO = !0, zO = OO
        },
        f: function() {
          try {
            nO || null == EO.return || EO.return()
          } finally {
            if (dO) throw zO
          }
        }
      }
    }

    function tO(OO, yO) {
      (null == yO || yO > OO.length) && (yO = OO.length);
      for (var EO = 0, kO = new Array(yO); EO < yO; EO++) kO[EO] = OO[EO];
      return kO
    }

    function gO(OO, yO) {
      for (var EO = 0; EO < yO.length; EO++) {
        var kO = yO[EO];
        kO.enumerable = kO.enumerable || !1, kO.configurable = !0, "value" in kO && (kO.writable = !0), Object.defineProperty(OO, kO.key, kO)
      }
    }

    function wO(OO, yO) {
      return wO = Object.setPrototypeOf || function(OO, yO) {
        return OO.__proto__ = yO, OO
      }, wO(OO, yO)
    }

    function bO(OO) {
      var yO = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (OO) {
          return !1
        }
      }();
      return function() {
        var EO, LO = UO(OO);
        if (yO) {
          var zO = UO(this).constructor;
          EO = Reflect.construct(LO, arguments, zO)
        } else EO = LO.apply(this, arguments);
        return function(OO, yO) {
          if (yO && ("object" === kO(yO) || "function" === typeof yO)) return yO;
          if (void 0 !== yO) throw new TypeError("Derived constructors may only return object or undefined");
          return DO(OO)
        }(this, EO)
      }
    }

    function DO(OO) {
      if (void 0 === OO) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return OO
    }

    function UO(OO) {
      return UO = Object.setPrototypeOf ? Object.getPrototypeOf : function(OO) {
        return OO.__proto__ || Object.getPrototypeOf(OO)
      }, UO(OO)
    }

    function RO(OO, yO, EO) {
      return yO in OO ? Object.defineProperty(OO, yO, {
        value: EO,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : OO[yO] = EO, OO
    }
    var KO = {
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
      cO = function(OO) {
        ! function(OO, yO) {
          if ("function" !== typeof yO && null !== yO) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(OO, "prototype", {
            value: Object.create(yO && yO.prototype, {
              constructor: {
                value: OO,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), yO && wO(OO, yO)
        }(nO, OO);
        var yO, EO, kO, zO = bO(nO);

        function nO(OO, yO) {
          var EO;
          return function(OO, yO) {
            if (!(OO instanceof yO)) throw new TypeError("Cannot call a class as a function")
          }(this, nO), RO(DO(EO = zO.call(this, OO, yO)), "handleFormat", (function(OO) {
            var yO = EO.props.format;
            return yO ? yO(OO) : OO
          })), RO(DO(EO), "handleUpdate", (function() {
            if (EO.slider) {
              var OO = EO.props.orientation,
                yO = (0, BO.capitalize)(KO.orientation[OO].dimension),
                kO = EO.slider["offset".concat(yO)],
                LO = EO.handle["offset".concat(yO)];
              EO.setState({
                limit: kO - LO,
                grab: LO / 2
              })
            }
          })), RO(DO(EO), "handleStart", (function(OO) {
            var yO = EO.props.onChangeStart;
            document.addEventListener("mousemove", EO.handleDrag), document.addEventListener("mouseup", EO.handleEnd), EO.setState({
              active: !0
            }, (function() {
              yO && yO(OO)
            }))
          })), RO(DO(EO), "handleDrag", (function(OO) {
            OO.stopPropagation();
            var yO = EO.props.onChange,
              kO = OO.target,
              LO = kO.className,
              zO = kO.classList,
              nO = kO.dataset;
            if (yO && "rangeslider__labels" !== LO) {
              var dO = EO.position(OO);
              zO && zO.contains("rangeslider__label-item") && nO.value && (dO = parseFloat(nO.value)), yO && yO(dO, OO)
            }
          })), RO(DO(EO), "handleEnd", (function(OO) {
            var yO = EO.props.onChangeComplete;
            EO.setState({
              active: !1
            }, (function() {
              yO && yO(OO)
            })), document.removeEventListener("mousemove", EO.handleDrag), document.removeEventListener("mouseup", EO.handleEnd)
          })), RO(DO(EO), "handleKeyDown", (function(OO) {
            OO.preventDefault();
            var yO, kO = OO.keyCode,
              LO = EO.props,
              zO = LO.value,
              nO = LO.min,
              dO = LO.max,
              BO = LO.step,
              HO = LO.onChange;
            switch (kO) {
              case 38:
              case 39:
                yO = zO + BO > dO ? dO : zO + BO, HO && HO(yO, OO);
                break;
              case 37:
              case 40:
                yO = zO - BO < nO ? nO : zO - BO, HO && HO(yO, OO)
            }
          })), RO(DO(EO), "getPositionFromValue", (function(OO) {
            var yO = EO.state.limit,
              kO = EO.props,
              LO = kO.min,
              zO = (OO - LO) / (kO.max - LO);
            return Math.round(zO * yO)
          })), RO(DO(EO), "getValueFromPosition", (function(OO) {
            var yO = EO.state.limit,
              kO = EO.props,
              LO = kO.orientation,
              zO = kO.min,
              nO = kO.max,
              dO = kO.step,
              HO = (0, BO.clamp)(OO, 0, yO) / (yO || 1),
              QO = dO * Math.round(HO * (nO - zO) / dO),
              hO = "horizontal" === LO ? QO + zO : nO - QO;
            return (0, BO.clamp)(hO, zO, nO)
          })), RO(DO(EO), "position", (function(OO) {
            var yO = EO.state.grab,
              kO = EO.props,
              LO = kO.orientation,
              zO = kO.reverse,
              nO = EO.slider,
              dO = KO.orientation[LO].coordinate,
              HO = zO ? KO.orientation[LO].reverseDirection : KO.orientation[LO].direction,
              QO = "client".concat((0, BO.capitalize)(dO)),
              hO = OO.touches ? OO.touches[0][QO] : OO[QO],
              VO = nO.getBoundingClientRect()[HO],
              tO = zO ? VO - hO - yO : hO - VO - yO;
            return EO.getValueFromPosition(tO)
          })), RO(DO(EO), "coordinates", (function(OO) {
            var yO = EO.state,
              kO = yO.limit,
              LO = yO.grab,
              zO = EO.props.orientation,
              nO = EO.getValueFromPosition(OO),
              dO = EO.getPositionFromValue(nO),
              BO = "horizontal" === zO ? dO + LO : dO;
            return {
              fill: "horizontal" === zO ? BO : kO - BO,
              handle: BO,
              label: BO
            }
          })), RO(DO(EO), "renderLabels", (function(OO) {
            return (0, HO.jsx)("ul", {
              ref: function(OO) {
                EO.labels = OO
              },
              className: (0, LO.default)("rangeslider__labels"),
              children: OO
            })
          })), EO.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, EO
        }
        return yO = nO, (EO = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new dO.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var OO = this,
              yO = this.props,
              EO = yO.value,
              kO = yO.orientation,
              zO = yO.className,
              nO = yO.tooltip,
              dO = yO.reverse,
              BO = yO.labels,
              QO = yO.min,
              hO = yO.max,
              tO = yO.handleLabel,
              gO = this.state.active,
              wO = KO.orientation[kO].dimension,
              bO = dO ? KO.orientation[kO].reverseDirection : KO.orientation[kO].direction,
              DO = this.getPositionFromValue(EO),
              UO = this.coordinates(DO),
              cO = RO({}, wO, "".concat(UO.fill, "px")),
              FO = RO({}, bO, "".concat(UO.handle, "px")),
              fO = nO && gO,
              GO = [],
              ZO = Object.keys(BO);
            if (ZO.length > 0) {
              var vO, JO = VO(ZO = ZO.sort((function(OO, yO) {
                return dO ? OO - yO : yO - OO
              })));
              try {
                for (JO.s(); !(vO = JO.n()).done;) {
                  var pO = vO.value,
                    mO = this.getPositionFromValue(pO),
                    jO = this.coordinates(mO),
                    sO = RO({}, bO, "".concat(jO.label, "px"));
                  GO.push((0, HO.jsx)("li", {
                    className: (0, LO.default)("rangeslider__label-item"),
                    "data-value": pO,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: sO,
                    children: this.props.labels[pO]
                  }, pO))
                }
              } catch (oO) {
                JO.e(oO)
              } finally {
                JO.f()
              }
            }
            return (0, HO.jsxs)("div", {
              ref: function(yO) {
                OO.slider = yO
              },
              className: (0, LO.default)("rangeslider", "rangeslider-".concat(kO), {
                "rangeslider-reverse": dO
              }, zO),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": QO,
              "aria-valuemax": hO,
              "aria-valuenow": EO,
              "aria-orientation": kO,
              children: [(0, HO.jsx)("div", {
                className: "rangeslider__fill",
                style: cO
              }), (0, HO.jsxs)("div", {
                ref: function(yO) {
                  OO.handle = yO
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: FO,
                tabIndex: 0,
                children: [fO && (0, HO.jsx)("div", {
                  ref: function(yO) {
                    OO.tooltip = yO
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, HO.jsx)("span", {
                    children: this.handleFormat(EO)
                  })
                }), (0, HO.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: tO
                })]
              }), BO && this.renderLabels(GO)]
            })
          }
        }]) && gO(yO.prototype, EO), kO && gO(yO, kO), Object.defineProperty(yO, "prototype", {
          writable: !1
        }), nO
      }(zO.Component);
    RO(cO, "propTypes", {
      min: nO.default.number,
      max: nO.default.number,
      step: nO.default.number,
      value: nO.default.number,
      orientation: nO.default.string,
      tooltip: nO.default.bool,
      reverse: nO.default.bool,
      labels: nO.default.object,
      handleLabel: nO.default.string,
      format: nO.default.func,
      onChangeStart: nO.default.func,
      onChange: nO.default.func,
      onChangeComplete: nO.default.func
    }), RO(cO, "defaultProps", {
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
    var FO = cO;
    yO.default = FO
  },
  9227: (OO, yO, EO) => {
    var kO;
    yO.d = void 0;
    var LO = ((kO = EO(9236)) && kO.__esModule ? kO : {
      default: kO
    }).default;
    yO.d = LO
  },
  9249: (OO, yO) => {
    Object.defineProperty(yO, "__esModule", {
      value: !0
    }), yO.capitalize = function(OO) {
      return OO.charAt(0).toUpperCase() + OO.substr(1)
    }, yO.clamp = function(OO, yO, EO) {
      return Math.min(Math.max(OO, yO), EO)
    }
  },
  7446: (OO, yO, EO) => {
    var kO = EO(7449);

    function LO() {}

    function zO() {}
    zO.resetWarningCache = LO, OO.exports = function() {
      function OO(OO, yO, EO, LO, zO, nO) {
        if (nO !== kO) {
          var dO = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw dO.name = "Invariant Violation", dO
        }
      }

      function yO() {
        return OO
      }
      OO.isRequired = OO;
      var EO = {
        array: OO,
        bigint: OO,
        bool: OO,
        func: OO,
        number: OO,
        object: OO,
        string: OO,
        symbol: OO,
        any: OO,
        arrayOf: yO,
        element: OO,
        elementType: OO,
        instanceOf: yO,
        node: OO,
        objectOf: yO,
        oneOf: yO,
        oneOfType: yO,
        shape: yO,
        exact: yO,
        checkPropTypes: zO,
        resetWarningCache: LO
      };
      return EO.PropTypes = EO, EO
    }
  },
  7444: (OO, yO, EO) => {
    OO.exports = EO(7446)()
  },
  7449: OO => {
    OO.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9242: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => GO
    });
    var kO = function() {
        if ("undefined" !== typeof Map) return Map;

        function OO(OO, yO) {
          var EO = -1;
          return OO.some((function(OO, kO) {
            return OO[0] === yO && (EO = kO, !0)
          })), EO
        }
        return function() {
          function yO() {
            this.__entries__ = []
          }
          return Object.defineProperty(yO.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), yO.prototype.get = function(yO) {
            var EO = OO(this.__entries__, yO),
              kO = this.__entries__[EO];
            return kO && kO[1]
          }, yO.prototype.set = function(yO, EO) {
            var kO = OO(this.__entries__, yO);
            ~kO ? this.__entries__[kO][1] = EO : this.__entries__.push([yO, EO])
          }, yO.prototype.delete = function(yO) {
            var EO = this.__entries__,
              kO = OO(EO, yO);
            ~kO && EO.splice(kO, 1)
          }, yO.prototype.has = function(yO) {
            return !!~OO(this.__entries__, yO)
          }, yO.prototype.clear = function() {
            this.__entries__.splice(0)
          }, yO.prototype.forEach = function(OO, yO) {
            void 0 === yO && (yO = null);
            for (var EO = 0, kO = this.__entries__; EO < kO.length; EO++) {
              var LO = kO[EO];
              OO.call(yO, LO[1], LO[0])
            }
          }, yO
        }()
      }(),
      LO = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      zO = "undefined" !== typeof EO.g && EO.g.Math === Math ? EO.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      nO = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(zO) : function(OO) {
        return setTimeout((function() {
          return OO(Date.now())
        }), 1e3 / 60)
      };
    var dO = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      BO = "undefined" !== typeof MutationObserver,
      HO = function() {
        function OO() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(OO, yO) {
            var EO = !1,
              kO = !1,
              LO = 0;

            function zO() {
              EO && (EO = !1, OO()), kO && BO()
            }

            function dO() {
              nO(zO)
            }

            function BO() {
              var OO = Date.now();
              if (EO) {
                if (OO - LO < 2) return;
                kO = !0
              } else EO = !0, kO = !1, setTimeout(dO, yO);
              LO = OO
            }
            return BO
          }(this.refresh.bind(this), 20)
        }
        return OO.prototype.addObserver = function(OO) {
          ~this.observers_.indexOf(OO) || this.observers_.push(OO), this.connected_ || this.connect_()
        }, OO.prototype.removeObserver = function(OO) {
          var yO = this.observers_,
            EO = yO.indexOf(OO);
          ~EO && yO.splice(EO, 1), !yO.length && this.connected_ && this.disconnect_()
        }, OO.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, OO.prototype.updateObservers_ = function() {
          var OO = this.observers_.filter((function(OO) {
            return OO.gatherActive(), OO.hasActive()
          }));
          return OO.forEach((function(OO) {
            return OO.broadcastActive()
          })), OO.length > 0
        }, OO.prototype.connect_ = function() {
          LO && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), BO ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, OO.prototype.disconnect_ = function() {
          LO && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, OO.prototype.onTransitionEnd_ = function(OO) {
          var yO = OO.propertyName,
            EO = void 0 === yO ? "" : yO;
          dO.some((function(OO) {
            return !!~EO.indexOf(OO)
          })) && this.refresh()
        }, OO.getInstance = function() {
          return this.instance_ || (this.instance_ = new OO), this.instance_
        }, OO.instance_ = null, OO
      }(),
      QO = function(OO, yO) {
        for (var EO = 0, kO = Object.keys(yO); EO < kO.length; EO++) {
          var LO = kO[EO];
          Object.defineProperty(OO, LO, {
            value: yO[LO],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return OO
      },
      hO = function(OO) {
        return OO && OO.ownerDocument && OO.ownerDocument.defaultView || zO
      },
      VO = UO(0, 0, 0, 0);

    function tO(OO) {
      return parseFloat(OO) || 0
    }

    function gO(OO) {
      for (var yO = [], EO = 1; EO < arguments.length; EO++) yO[EO - 1] = arguments[EO];
      return yO.reduce((function(yO, EO) {
        return yO + tO(OO["border-" + EO + "-width"])
      }), 0)
    }

    function wO(OO) {
      var yO = OO.clientWidth,
        EO = OO.clientHeight;
      if (!yO && !EO) return VO;
      var kO = hO(OO).getComputedStyle(OO),
        LO = function(OO) {
          for (var yO = {}, EO = 0, kO = ["top", "right", "bottom", "left"]; EO < kO.length; EO++) {
            var LO = kO[EO],
              zO = OO["padding-" + LO];
            yO[LO] = tO(zO)
          }
          return yO
        }(kO),
        zO = LO.left + LO.right,
        nO = LO.top + LO.bottom,
        dO = tO(kO.width),
        BO = tO(kO.height);
      if ("border-box" === kO.boxSizing && (Math.round(dO + zO) !== yO && (dO -= gO(kO, "left", "right") + zO), Math.round(BO + nO) !== EO && (BO -= gO(kO, "top", "bottom") + nO)), ! function(OO) {
          return OO === hO(OO).document.documentElement
        }(OO)) {
        var HO = Math.round(dO + zO) - yO,
          QO = Math.round(BO + nO) - EO;
        1 !== Math.abs(HO) && (dO -= HO), 1 !== Math.abs(QO) && (BO -= QO)
      }
      return UO(LO.left, LO.top, dO, BO)
    }
    var bO = "undefined" !== typeof SVGGraphicsElement ? function(OO) {
      return OO instanceof hO(OO).SVGGraphicsElement
    } : function(OO) {
      return OO instanceof hO(OO).SVGElement && "function" === typeof OO.getBBox
    };

    function DO(OO) {
      return LO ? bO(OO) ? function(OO) {
        var yO = OO.getBBox();
        return UO(0, 0, yO.width, yO.height)
      }(OO) : wO(OO) : VO
    }

    function UO(OO, yO, EO, kO) {
      return {
        x: OO,
        y: yO,
        width: EO,
        height: kO
      }
    }
    var RO = function() {
        function OO(OO) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = UO(0, 0, 0, 0), this.target = OO
        }
        return OO.prototype.isActive = function() {
          var OO = DO(this.target);
          return this.contentRect_ = OO, OO.width !== this.broadcastWidth || OO.height !== this.broadcastHeight
        }, OO.prototype.broadcastRect = function() {
          var OO = this.contentRect_;
          return this.broadcastWidth = OO.width, this.broadcastHeight = OO.height, OO
        }, OO
      }(),
      KO = function(OO, yO) {
        var EO = function(OO) {
          var yO = OO.x,
            EO = OO.y,
            kO = OO.width,
            LO = OO.height,
            zO = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            nO = Object.create(zO.prototype);
          return QO(nO, {
            x: yO,
            y: EO,
            width: kO,
            height: LO,
            top: EO,
            right: yO + kO,
            bottom: LO + EO,
            left: yO
          }), nO
        }(yO);
        QO(this, {
          target: OO,
          contentRect: EO
        })
      },
      cO = function() {
        function OO(OO, yO, EO) {
          if (this.activeObservations_ = [], this.observations_ = new kO, "function" !== typeof OO) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = OO, this.controller_ = yO, this.callbackCtx_ = EO
        }
        return OO.prototype.observe = function(OO) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(OO instanceof hO(OO).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var yO = this.observations_;
            yO.has(OO) || (yO.set(OO, new RO(OO)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, OO.prototype.unobserve = function(OO) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(OO instanceof hO(OO).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var yO = this.observations_;
            yO.has(OO) && (yO.delete(OO), yO.size || this.controller_.removeObserver(this))
          }
        }, OO.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, OO.prototype.gatherActive = function() {
          var OO = this;
          this.clearActive(), this.observations_.forEach((function(yO) {
            yO.isActive() && OO.activeObservations_.push(yO)
          }))
        }, OO.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var OO = this.callbackCtx_,
              yO = this.activeObservations_.map((function(OO) {
                return new KO(OO.target, OO.broadcastRect())
              }));
            this.callback_.call(OO, yO, OO), this.clearActive()
          }
        }, OO.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, OO.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, OO
      }(),
      FO = "undefined" !== typeof WeakMap ? new WeakMap : new kO,
      fO = function OO(yO) {
        if (!(this instanceof OO)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var EO = HO.getInstance(),
          kO = new cO(yO, EO, this);
        FO.set(this, kO)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(OO) {
      fO.prototype[OO] = function() {
        var yO;
        return (yO = FO.get(this))[OO].apply(yO, arguments)
      }
    }));
    const GO = "undefined" !== typeof zO.ResizeObserver ? zO.ResizeObserver : fO
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);