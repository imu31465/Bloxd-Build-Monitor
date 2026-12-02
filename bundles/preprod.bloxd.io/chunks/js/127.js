export const id = 127;
export const ids = [127];
export const modules = {
  6453: (VV, XV, PV) => {
    function tV(VV) {
      return tV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, tV(VV)
    }
    Object.defineProperty(XV, "__esModule", {
      value: !0
    }), XV.default = void 0;
    var pV = cV(PV(1250)),
      fV = function(VV, XV) {
        if (!XV && VV && VV.__esModule) return VV;
        if (null === VV || "object" !== tV(VV) && "function" !== typeof VV) return {
          default: VV
        };
        var PV = ZV(XV);
        if (PV && PV.has(VV)) return PV.get(VV);
        var pV = {},
          fV = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var IV in VV)
          if ("default" !== IV && Object.prototype.hasOwnProperty.call(VV, IV)) {
            var SV = fV ? Object.getOwnPropertyDescriptor(VV, IV) : null;
            SV && (SV.get || SV.set) ? Object.defineProperty(pV, IV, SV) : pV[IV] = VV[IV]
          } pV.default = VV, PV && PV.set(VV, pV);
        return pV
      }(PV(70)),
      IV = cV(PV(6410)),
      SV = cV(PV(6456)),
      gV = PV(6461),
      jV = PV(1452);

    function ZV(VV) {
      if ("function" !== typeof WeakMap) return null;
      var XV = new WeakMap,
        PV = new WeakMap;
      return (ZV = function(VV) {
        return VV ? PV : XV
      })(VV)
    }

    function cV(VV) {
      return VV && VV.__esModule ? VV : {
        default: VV
      }
    }

    function bV(VV, XV) {
      var PV = "undefined" !== typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
      if (!PV) {
        if (Array.isArray(VV) || (PV = function(VV, XV) {
            if (!VV) return;
            if ("string" === typeof VV) return kV(VV, XV);
            var PV = Object.prototype.toString.call(VV).slice(8, -1);
            "Object" === PV && VV.constructor && (PV = VV.constructor.name);
            if ("Map" === PV || "Set" === PV) return Array.from(VV);
            if ("Arguments" === PV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(PV)) return kV(VV, XV)
          }(VV)) || XV && VV && "number" === typeof VV.length) {
          PV && (VV = PV);
          var tV = 0,
            pV = function() {};
          return {
            s: pV,
            n: function() {
              return tV >= VV.length ? {
                done: !0
              } : {
                done: !1,
                value: VV[tV++]
              }
            },
            e: function(VV) {
              throw VV
            },
            f: pV
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var fV, IV = !0,
        SV = !1;
      return {
        s: function() {
          PV = PV.call(VV)
        },
        n: function() {
          var VV = PV.next();
          return IV = VV.done, VV
        },
        e: function(VV) {
          SV = !0, fV = VV
        },
        f: function() {
          try {
            IV || null == PV.return || PV.return()
          } finally {
            if (SV) throw fV
          }
        }
      }
    }

    function kV(VV, XV) {
      (null == XV || XV > VV.length) && (XV = VV.length);
      for (var PV = 0, tV = new Array(XV); PV < XV; PV++) tV[PV] = VV[PV];
      return tV
    }

    function LV(VV, XV) {
      for (var PV = 0; PV < XV.length; PV++) {
        var tV = XV[PV];
        tV.enumerable = tV.enumerable || !1, tV.configurable = !0, "value" in tV && (tV.writable = !0), Object.defineProperty(VV, tV.key, tV)
      }
    }

    function TV(VV, XV) {
      return TV = Object.setPrototypeOf || function(VV, XV) {
        return VV.__proto__ = XV, VV
      }, TV(VV, XV)
    }

    function wV(VV) {
      var XV = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (VV) {
          return !1
        }
      }();
      return function() {
        var PV, pV = eV(VV);
        if (XV) {
          var fV = eV(this).constructor;
          PV = Reflect.construct(pV, arguments, fV)
        } else PV = pV.apply(this, arguments);
        return function(VV, XV) {
          if (XV && ("object" === tV(XV) || "function" === typeof XV)) return XV;
          if (void 0 !== XV) throw new TypeError("Derived constructors may only return object or undefined");
          return nV(VV)
        }(this, PV)
      }
    }

    function nV(VV) {
      if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return VV
    }

    function eV(VV) {
      return eV = Object.setPrototypeOf ? Object.getPrototypeOf : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, eV(VV)
    }

    function sV(VV, XV, PV) {
      return XV in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }
    var YV = {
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
      UV = function(VV) {
        ! function(VV, XV) {
          if ("function" !== typeof XV && null !== XV) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(VV, "prototype", {
            value: Object.create(XV && XV.prototype, {
              constructor: {
                value: VV,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), XV && TV(VV, XV)
        }(IV, VV);
        var XV, PV, tV, fV = wV(IV);

        function IV(VV, XV) {
          var PV;
          return function(VV, XV) {
            if (!(VV instanceof XV)) throw new TypeError("Cannot call a class as a function")
          }(this, IV), sV(nV(PV = fV.call(this, VV, XV)), "handleFormat", (function(VV) {
            var XV = PV.props.format;
            return XV ? XV(VV) : VV
          })), sV(nV(PV), "handleUpdate", (function() {
            if (PV.slider) {
              var VV = PV.props.orientation,
                XV = (0, gV.capitalize)(YV.orientation[VV].dimension),
                tV = PV.slider["offset".concat(XV)],
                pV = PV.handle["offset".concat(XV)];
              PV.setState({
                limit: tV - pV,
                grab: pV / 2
              })
            }
          })), sV(nV(PV), "handleStart", (function(VV) {
            var XV = PV.props.onChangeStart;
            document.addEventListener("mousemove", PV.handleDrag), document.addEventListener("mouseup", PV.handleEnd), PV.setState({
              active: !0
            }, (function() {
              XV && XV(VV)
            }))
          })), sV(nV(PV), "handleDrag", (function(VV) {
            VV.stopPropagation();
            var XV = PV.props.onChange,
              tV = VV.target,
              pV = tV.className,
              fV = tV.classList,
              IV = tV.dataset;
            if (XV && "rangeslider__labels" !== pV) {
              var SV = PV.position(VV);
              fV && fV.contains("rangeslider__label-item") && IV.value && (SV = parseFloat(IV.value)), XV && XV(SV, VV)
            }
          })), sV(nV(PV), "handleEnd", (function(VV) {
            var XV = PV.props.onChangeComplete;
            PV.setState({
              active: !1
            }, (function() {
              XV && XV(VV)
            })), document.removeEventListener("mousemove", PV.handleDrag), document.removeEventListener("mouseup", PV.handleEnd)
          })), sV(nV(PV), "handleKeyDown", (function(VV) {
            VV.preventDefault();
            var XV, tV = VV.keyCode,
              pV = PV.props,
              fV = pV.value,
              IV = pV.min,
              SV = pV.max,
              gV = pV.step,
              jV = pV.onChange;
            switch (tV) {
              case 38:
              case 39:
                XV = fV + gV > SV ? SV : fV + gV, jV && jV(XV, VV);
                break;
              case 37:
              case 40:
                XV = fV - gV < IV ? IV : fV - gV, jV && jV(XV, VV)
            }
          })), sV(nV(PV), "getPositionFromValue", (function(VV) {
            var XV = PV.state.limit,
              tV = PV.props,
              pV = tV.min,
              fV = (VV - pV) / (tV.max - pV);
            return Math.round(fV * XV)
          })), sV(nV(PV), "getValueFromPosition", (function(VV) {
            var XV = PV.state.limit,
              tV = PV.props,
              pV = tV.orientation,
              fV = tV.min,
              IV = tV.max,
              SV = tV.step,
              jV = (0, gV.clamp)(VV, 0, XV) / (XV || 1),
              ZV = SV * Math.round(jV * (IV - fV) / SV),
              cV = "horizontal" === pV ? ZV + fV : IV - ZV;
            return (0, gV.clamp)(cV, fV, IV)
          })), sV(nV(PV), "position", (function(VV) {
            var XV = PV.state.grab,
              tV = PV.props,
              pV = tV.orientation,
              fV = tV.reverse,
              IV = PV.slider,
              SV = YV.orientation[pV].coordinate,
              jV = fV ? YV.orientation[pV].reverseDirection : YV.orientation[pV].direction,
              ZV = "client".concat((0, gV.capitalize)(SV)),
              cV = VV.touches ? VV.touches[0][ZV] : VV[ZV],
              bV = IV.getBoundingClientRect()[jV],
              kV = fV ? bV - cV - XV : cV - bV - XV;
            return PV.getValueFromPosition(kV)
          })), sV(nV(PV), "coordinates", (function(VV) {
            var XV = PV.state,
              tV = XV.limit,
              pV = XV.grab,
              fV = PV.props.orientation,
              IV = PV.getValueFromPosition(VV),
              SV = PV.getPositionFromValue(IV),
              gV = "horizontal" === fV ? SV + pV : SV;
            return {
              fill: "horizontal" === fV ? gV : tV - gV,
              handle: gV,
              label: gV
            }
          })), sV(nV(PV), "renderLabels", (function(VV) {
            return (0, jV.jsx)("ul", {
              ref: function(VV) {
                PV.labels = VV
              },
              className: (0, pV.default)("rangeslider__labels"),
              children: VV
            })
          })), PV.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, PV
        }
        return XV = IV, (PV = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new SV.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var VV = this,
              XV = this.props,
              PV = XV.value,
              tV = XV.orientation,
              fV = XV.className,
              IV = XV.tooltip,
              SV = XV.reverse,
              gV = XV.labels,
              ZV = XV.min,
              cV = XV.max,
              kV = XV.handleLabel,
              LV = this.state.active,
              TV = YV.orientation[tV].dimension,
              wV = SV ? YV.orientation[tV].reverseDirection : YV.orientation[tV].direction,
              nV = this.getPositionFromValue(PV),
              eV = this.coordinates(nV),
              UV = sV({}, TV, "".concat(eV.fill, "px")),
              CV = sV({}, wV, "".concat(eV.handle, "px")),
              lV = IV && LV,
              EV = [],
              OV = Object.keys(gV);
            if (OV.length > 0) {
              var FV, KV = bV(OV = OV.sort((function(VV, XV) {
                return SV ? VV - XV : XV - VV
              })));
              try {
                for (KV.s(); !(FV = KV.n()).done;) {
                  var rV = FV.value,
                    WV = this.getPositionFromValue(rV),
                    dV = this.coordinates(WV),
                    aV = sV({}, wV, "".concat(dV.label, "px"));
                  EV.push((0, jV.jsx)("li", {
                    className: (0, pV.default)("rangeslider__label-item"),
                    "data-value": rV,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: aV,
                    children: this.props.labels[rV]
                  }, rV))
                }
              } catch (iV) {
                KV.e(iV)
              } finally {
                KV.f()
              }
            }
            return (0, jV.jsxs)("div", {
              ref: function(XV) {
                VV.slider = XV
              },
              className: (0, pV.default)("rangeslider", "rangeslider-".concat(tV), {
                "rangeslider-reverse": SV
              }, fV),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": ZV,
              "aria-valuemax": cV,
              "aria-valuenow": PV,
              "aria-orientation": tV,
              children: [(0, jV.jsx)("div", {
                className: "rangeslider__fill",
                style: UV
              }), (0, jV.jsxs)("div", {
                ref: function(XV) {
                  VV.handle = XV
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: CV,
                tabIndex: 0,
                children: [lV && (0, jV.jsx)("div", {
                  ref: function(XV) {
                    VV.tooltip = XV
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, jV.jsx)("span", {
                    children: this.handleFormat(PV)
                  })
                }), (0, jV.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: kV
                })]
              }), gV && this.renderLabels(EV)]
            })
          }
        }]) && LV(XV.prototype, PV), tV && LV(XV, tV), Object.defineProperty(XV, "prototype", {
          writable: !1
        }), IV
      }(fV.Component);
    sV(UV, "propTypes", {
      min: IV.default.number,
      max: IV.default.number,
      step: IV.default.number,
      value: IV.default.number,
      orientation: IV.default.string,
      tooltip: IV.default.bool,
      reverse: IV.default.bool,
      labels: IV.default.object,
      handleLabel: IV.default.string,
      format: IV.default.func,
      onChangeStart: IV.default.func,
      onChange: IV.default.func,
      onChangeComplete: IV.default.func
    }), sV(UV, "defaultProps", {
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
    var CV = UV;
    XV.default = CV
  },
  6445: (VV, XV, PV) => {
    var tV;
    XV.c = void 0;
    var pV = ((tV = PV(6453)) && tV.__esModule ? tV : {
      default: tV
    }).default;
    XV.c = pV
  },
  6461: (VV, XV) => {
    Object.defineProperty(XV, "__esModule", {
      value: !0
    }), XV.capitalize = function(VV) {
      return VV.charAt(0).toUpperCase() + VV.substr(1)
    }, XV.clamp = function(VV, XV, PV) {
      return Math.min(Math.max(VV, XV), PV)
    }
  },
  6412: (VV, XV, PV) => {
    var tV = PV(6420);

    function pV() {}

    function fV() {}
    fV.resetWarningCache = pV, VV.exports = function() {
      function VV(VV, XV, PV, pV, fV, IV) {
        if (IV !== tV) {
          var SV = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw SV.name = "Invariant Violation", SV
        }
      }

      function XV() {
        return VV
      }
      VV.isRequired = VV;
      var PV = {
        array: VV,
        bigint: VV,
        bool: VV,
        func: VV,
        number: VV,
        object: VV,
        string: VV,
        symbol: VV,
        any: VV,
        arrayOf: XV,
        element: VV,
        elementType: VV,
        instanceOf: XV,
        node: VV,
        objectOf: XV,
        oneOf: XV,
        oneOfType: XV,
        shape: XV,
        exact: XV,
        checkPropTypes: fV,
        resetWarningCache: pV
      };
      return PV.PropTypes = PV, PV
    }
  },
  6410: (VV, XV, PV) => {
    VV.exports = PV(6412)()
  },
  6420: VV => {
    VV.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  6456: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => EV
    });
    var tV = function() {
        if ("undefined" !== typeof Map) return Map;

        function VV(VV, XV) {
          var PV = -1;
          return VV.some((function(VV, tV) {
            return VV[0] === XV && (PV = tV, !0)
          })), PV
        }
        return function() {
          function XV() {
            this.__entries__ = []
          }
          return Object.defineProperty(XV.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), XV.prototype.get = function(XV) {
            var PV = VV(this.__entries__, XV),
              tV = this.__entries__[PV];
            return tV && tV[1]
          }, XV.prototype.set = function(XV, PV) {
            var tV = VV(this.__entries__, XV);
            ~tV ? this.__entries__[tV][1] = PV : this.__entries__.push([XV, PV])
          }, XV.prototype.delete = function(XV) {
            var PV = this.__entries__,
              tV = VV(PV, XV);
            ~tV && PV.splice(tV, 1)
          }, XV.prototype.has = function(XV) {
            return !!~VV(this.__entries__, XV)
          }, XV.prototype.clear = function() {
            this.__entries__.splice(0)
          }, XV.prototype.forEach = function(VV, XV) {
            void 0 === XV && (XV = null);
            for (var PV = 0, tV = this.__entries__; PV < tV.length; PV++) {
              var pV = tV[PV];
              VV.call(XV, pV[1], pV[0])
            }
          }, XV
        }()
      }(),
      pV = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      fV = "undefined" !== typeof PV.g && PV.g.Math === Math ? PV.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      IV = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(fV) : function(VV) {
        return setTimeout((function() {
          return VV(Date.now())
        }), 1e3 / 60)
      };
    var SV = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      gV = "undefined" !== typeof MutationObserver,
      jV = function() {
        function VV() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(VV, XV) {
            var PV = !1,
              tV = !1,
              pV = 0;

            function fV() {
              PV && (PV = !1, VV()), tV && gV()
            }

            function SV() {
              IV(fV)
            }

            function gV() {
              var VV = Date.now();
              if (PV) {
                if (VV - pV < 2) return;
                tV = !0
              } else PV = !0, tV = !1, setTimeout(SV, XV);
              pV = VV
            }
            return gV
          }(this.refresh.bind(this), 20)
        }
        return VV.prototype.addObserver = function(VV) {
          ~this.observers_.indexOf(VV) || this.observers_.push(VV), this.connected_ || this.connect_()
        }, VV.prototype.removeObserver = function(VV) {
          var XV = this.observers_,
            PV = XV.indexOf(VV);
          ~PV && XV.splice(PV, 1), !XV.length && this.connected_ && this.disconnect_()
        }, VV.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, VV.prototype.updateObservers_ = function() {
          var VV = this.observers_.filter((function(VV) {
            return VV.gatherActive(), VV.hasActive()
          }));
          return VV.forEach((function(VV) {
            return VV.broadcastActive()
          })), VV.length > 0
        }, VV.prototype.connect_ = function() {
          pV && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), gV ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, VV.prototype.disconnect_ = function() {
          pV && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, VV.prototype.onTransitionEnd_ = function(VV) {
          var XV = VV.propertyName,
            PV = void 0 === XV ? "" : XV;
          SV.some((function(VV) {
            return !!~PV.indexOf(VV)
          })) && this.refresh()
        }, VV.getInstance = function() {
          return this.instance_ || (this.instance_ = new VV), this.instance_
        }, VV.instance_ = null, VV
      }(),
      ZV = function(VV, XV) {
        for (var PV = 0, tV = Object.keys(XV); PV < tV.length; PV++) {
          var pV = tV[PV];
          Object.defineProperty(VV, pV, {
            value: XV[pV],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return VV
      },
      cV = function(VV) {
        return VV && VV.ownerDocument && VV.ownerDocument.defaultView || fV
      },
      bV = eV(0, 0, 0, 0);

    function kV(VV) {
      return parseFloat(VV) || 0
    }

    function LV(VV) {
      for (var XV = [], PV = 1; PV < arguments.length; PV++) XV[PV - 1] = arguments[PV];
      return XV.reduce((function(XV, PV) {
        return XV + kV(VV["border-" + PV + "-width"])
      }), 0)
    }

    function TV(VV) {
      var XV = VV.clientWidth,
        PV = VV.clientHeight;
      if (!XV && !PV) return bV;
      var tV = cV(VV).getComputedStyle(VV),
        pV = function(VV) {
          for (var XV = {}, PV = 0, tV = ["top", "right", "bottom", "left"]; PV < tV.length; PV++) {
            var pV = tV[PV],
              fV = VV["padding-" + pV];
            XV[pV] = kV(fV)
          }
          return XV
        }(tV),
        fV = pV.left + pV.right,
        IV = pV.top + pV.bottom,
        SV = kV(tV.width),
        gV = kV(tV.height);
      if ("border-box" === tV.boxSizing && (Math.round(SV + fV) !== XV && (SV -= LV(tV, "left", "right") + fV), Math.round(gV + IV) !== PV && (gV -= LV(tV, "top", "bottom") + IV)), ! function(VV) {
          return VV === cV(VV).document.documentElement
        }(VV)) {
        var jV = Math.round(SV + fV) - XV,
          ZV = Math.round(gV + IV) - PV;
        1 !== Math.abs(jV) && (SV -= jV), 1 !== Math.abs(ZV) && (gV -= ZV)
      }
      return eV(pV.left, pV.top, SV, gV)
    }
    var wV = "undefined" !== typeof SVGGraphicsElement ? function(VV) {
      return VV instanceof cV(VV).SVGGraphicsElement
    } : function(VV) {
      return VV instanceof cV(VV).SVGElement && "function" === typeof VV.getBBox
    };

    function nV(VV) {
      return pV ? wV(VV) ? function(VV) {
        var XV = VV.getBBox();
        return eV(0, 0, XV.width, XV.height)
      }(VV) : TV(VV) : bV
    }

    function eV(VV, XV, PV, tV) {
      return {
        x: VV,
        y: XV,
        width: PV,
        height: tV
      }
    }
    var sV = function() {
        function VV(VV) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = eV(0, 0, 0, 0), this.target = VV
        }
        return VV.prototype.isActive = function() {
          var VV = nV(this.target);
          return this.contentRect_ = VV, VV.width !== this.broadcastWidth || VV.height !== this.broadcastHeight
        }, VV.prototype.broadcastRect = function() {
          var VV = this.contentRect_;
          return this.broadcastWidth = VV.width, this.broadcastHeight = VV.height, VV
        }, VV
      }(),
      YV = function(VV, XV) {
        var PV = function(VV) {
          var XV = VV.x,
            PV = VV.y,
            tV = VV.width,
            pV = VV.height,
            fV = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            IV = Object.create(fV.prototype);
          return ZV(IV, {
            x: XV,
            y: PV,
            width: tV,
            height: pV,
            top: PV,
            right: XV + tV,
            bottom: pV + PV,
            left: XV
          }), IV
        }(XV);
        ZV(this, {
          target: VV,
          contentRect: PV
        })
      },
      UV = function() {
        function VV(VV, XV, PV) {
          if (this.activeObservations_ = [], this.observations_ = new tV, "function" !== typeof VV) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = VV, this.controller_ = XV, this.callbackCtx_ = PV
        }
        return VV.prototype.observe = function(VV) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(VV instanceof cV(VV).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var XV = this.observations_;
            XV.has(VV) || (XV.set(VV, new sV(VV)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, VV.prototype.unobserve = function(VV) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(VV instanceof cV(VV).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var XV = this.observations_;
            XV.has(VV) && (XV.delete(VV), XV.size || this.controller_.removeObserver(this))
          }
        }, VV.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, VV.prototype.gatherActive = function() {
          var VV = this;
          this.clearActive(), this.observations_.forEach((function(XV) {
            XV.isActive() && VV.activeObservations_.push(XV)
          }))
        }, VV.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var VV = this.callbackCtx_,
              XV = this.activeObservations_.map((function(VV) {
                return new YV(VV.target, VV.broadcastRect())
              }));
            this.callback_.call(VV, XV, VV), this.clearActive()
          }
        }, VV.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, VV.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, VV
      }(),
      CV = "undefined" !== typeof WeakMap ? new WeakMap : new tV,
      lV = function VV(XV) {
        if (!(this instanceof VV)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var PV = jV.getInstance(),
          tV = new UV(XV, PV, this);
        CV.set(this, tV)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(VV) {
      lV.prototype[VV] = function() {
        var XV;
        return (XV = CV.get(this))[VV].apply(XV, arguments)
      }
    }));
    const EV = "undefined" !== typeof fV.ResizeObserver ? fV.ResizeObserver : lV
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);