export const id = 131;
export const ids = [131];
export const modules = {
  6667: (II, RI, sI) => {
    function WI(II) {
      return WI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, WI(II)
    }
    Object.defineProperty(RI, "__esModule", {
      value: !0
    }), RI.default = void 0;
    var QI = AI(sI(1368)),
      TI = function(II, RI) {
        if (!RI && II && II.__esModule) return II;
        if (null === II || "object" !== WI(II) && "function" !== typeof II) return {
          default: II
        };
        var sI = lI(RI);
        if (sI && sI.has(II)) return sI.get(II);
        var QI = {},
          TI = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var eI in II)
          if ("default" !== eI && Object.prototype.hasOwnProperty.call(II, eI)) {
            var gI = TI ? Object.getOwnPropertyDescriptor(II, eI) : null;
            gI && (gI.get || gI.set) ? Object.defineProperty(QI, eI, gI) : QI[eI] = II[eI]
          } QI.default = II, sI && sI.set(II, QI);
        return QI
      }(sI(73)),
      eI = AI(sI(6619)),
      gI = AI(sI(6669)),
      MI = sI(6672),
      OI = sI(1575);

    function lI(II) {
      if ("function" !== typeof WeakMap) return null;
      var RI = new WeakMap,
        sI = new WeakMap;
      return (lI = function(II) {
        return II ? sI : RI
      })(II)
    }

    function AI(II) {
      return II && II.__esModule ? II : {
        default: II
      }
    }

    function cI(II, RI) {
      var sI = "undefined" !== typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
      if (!sI) {
        if (Array.isArray(II) || (sI = function(II, RI) {
            if (!II) return;
            if ("string" === typeof II) return zI(II, RI);
            var sI = Object.prototype.toString.call(II).slice(8, -1);
            "Object" === sI && II.constructor && (sI = II.constructor.name);
            if ("Map" === sI || "Set" === sI) return Array.from(II);
            if ("Arguments" === sI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(sI)) return zI(II, RI)
          }(II)) || RI && II && "number" === typeof II.length) {
          sI && (II = sI);
          var WI = 0,
            QI = function() {};
          return {
            s: QI,
            n: function() {
              return WI >= II.length ? {
                done: !0
              } : {
                done: !1,
                value: II[WI++]
              }
            },
            e: function(II) {
              throw II
            },
            f: QI
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var TI, eI = !0,
        gI = !1;
      return {
        s: function() {
          sI = sI.call(II)
        },
        n: function() {
          var II = sI.next();
          return eI = II.done, II
        },
        e: function(II) {
          gI = !0, TI = II
        },
        f: function() {
          try {
            eI || null == sI.return || sI.return()
          } finally {
            if (gI) throw TI
          }
        }
      }
    }

    function zI(II, RI) {
      (null == RI || RI > II.length) && (RI = II.length);
      for (var sI = 0, WI = new Array(RI); sI < RI; sI++) WI[sI] = II[sI];
      return WI
    }

    function JI(II, RI) {
      for (var sI = 0; sI < RI.length; sI++) {
        var WI = RI[sI];
        WI.enumerable = WI.enumerable || !1, WI.configurable = !0, "value" in WI && (WI.writable = !0), Object.defineProperty(II, WI.key, WI)
      }
    }

    function qI(II, RI) {
      return qI = Object.setPrototypeOf || function(II, RI) {
        return II.__proto__ = RI, II
      }, qI(II, RI)
    }

    function XI(II) {
      var RI = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (II) {
          return !1
        }
      }();
      return function() {
        var sI, QI = EI(II);
        if (RI) {
          var TI = EI(this).constructor;
          sI = Reflect.construct(QI, arguments, TI)
        } else sI = QI.apply(this, arguments);
        return function(II, RI) {
          if (RI && ("object" === WI(RI) || "function" === typeof RI)) return RI;
          if (void 0 !== RI) throw new TypeError("Derived constructors may only return object or undefined");
          return wI(II)
        }(this, sI)
      }
    }

    function wI(II) {
      if (void 0 === II) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return II
    }

    function EI(II) {
      return EI = Object.setPrototypeOf ? Object.getPrototypeOf : function(II) {
        return II.__proto__ || Object.getPrototypeOf(II)
      }, EI(II)
    }

    function kI(II, RI, sI) {
      return RI in II ? Object.defineProperty(II, RI, {
        value: sI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[RI] = sI, II
    }
    var bI = {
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
      xI = function(II) {
        ! function(II, RI) {
          if ("function" !== typeof RI && null !== RI) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(II, "prototype", {
            value: Object.create(RI && RI.prototype, {
              constructor: {
                value: II,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), RI && qI(II, RI)
        }(eI, II);
        var RI, sI, WI, TI = XI(eI);

        function eI(II, RI) {
          var sI;
          return function(II, RI) {
            if (!(II instanceof RI)) throw new TypeError("Cannot call a class as a function")
          }(this, eI), kI(wI(sI = TI.call(this, II, RI)), "handleFormat", (function(II) {
            var RI = sI.props.format;
            return RI ? RI(II) : II
          })), kI(wI(sI), "handleUpdate", (function() {
            if (sI.slider) {
              var II = sI.props.orientation,
                RI = (0, MI.capitalize)(bI.orientation[II].dimension),
                WI = sI.slider["offset".concat(RI)],
                QI = sI.handle["offset".concat(RI)];
              sI.setState({
                limit: WI - QI,
                grab: QI / 2
              })
            }
          })), kI(wI(sI), "handleStart", (function(II) {
            var RI = sI.props.onChangeStart;
            document.addEventListener("mousemove", sI.handleDrag), document.addEventListener("mouseup", sI.handleEnd), sI.setState({
              active: !0
            }, (function() {
              RI && RI(II)
            }))
          })), kI(wI(sI), "handleDrag", (function(II) {
            II.stopPropagation();
            var RI = sI.props.onChange,
              WI = II.target,
              QI = WI.className,
              TI = WI.classList,
              eI = WI.dataset;
            if (RI && "rangeslider__labels" !== QI) {
              var gI = sI.position(II);
              TI && TI.contains("rangeslider__label-item") && eI.value && (gI = parseFloat(eI.value)), RI && RI(gI, II)
            }
          })), kI(wI(sI), "handleEnd", (function(II) {
            var RI = sI.props.onChangeComplete;
            sI.setState({
              active: !1
            }, (function() {
              RI && RI(II)
            })), document.removeEventListener("mousemove", sI.handleDrag), document.removeEventListener("mouseup", sI.handleEnd)
          })), kI(wI(sI), "handleKeyDown", (function(II) {
            II.preventDefault();
            var RI, WI = II.keyCode,
              QI = sI.props,
              TI = QI.value,
              eI = QI.min,
              gI = QI.max,
              MI = QI.step,
              OI = QI.onChange;
            switch (WI) {
              case 38:
              case 39:
                RI = TI + MI > gI ? gI : TI + MI, OI && OI(RI, II);
                break;
              case 37:
              case 40:
                RI = TI - MI < eI ? eI : TI - MI, OI && OI(RI, II)
            }
          })), kI(wI(sI), "getPositionFromValue", (function(II) {
            var RI = sI.state.limit,
              WI = sI.props,
              QI = WI.min,
              TI = (II - QI) / (WI.max - QI);
            return Math.round(TI * RI)
          })), kI(wI(sI), "getValueFromPosition", (function(II) {
            var RI = sI.state.limit,
              WI = sI.props,
              QI = WI.orientation,
              TI = WI.min,
              eI = WI.max,
              gI = WI.step,
              OI = (0, MI.clamp)(II, 0, RI) / (RI || 1),
              lI = gI * Math.round(OI * (eI - TI) / gI),
              AI = "horizontal" === QI ? lI + TI : eI - lI;
            return (0, MI.clamp)(AI, TI, eI)
          })), kI(wI(sI), "position", (function(II) {
            var RI = sI.state.grab,
              WI = sI.props,
              QI = WI.orientation,
              TI = WI.reverse,
              eI = sI.slider,
              gI = bI.orientation[QI].coordinate,
              OI = TI ? bI.orientation[QI].reverseDirection : bI.orientation[QI].direction,
              lI = "client".concat((0, MI.capitalize)(gI)),
              AI = II.touches ? II.touches[0][lI] : II[lI],
              cI = eI.getBoundingClientRect()[OI],
              zI = TI ? cI - AI - RI : AI - cI - RI;
            return sI.getValueFromPosition(zI)
          })), kI(wI(sI), "coordinates", (function(II) {
            var RI = sI.state,
              WI = RI.limit,
              QI = RI.grab,
              TI = sI.props.orientation,
              eI = sI.getValueFromPosition(II),
              gI = sI.getPositionFromValue(eI),
              MI = "horizontal" === TI ? gI + QI : gI;
            return {
              fill: "horizontal" === TI ? MI : WI - MI,
              handle: MI,
              label: MI
            }
          })), kI(wI(sI), "renderLabels", (function(II) {
            return (0, OI.jsx)("ul", {
              ref: function(II) {
                sI.labels = II
              },
              className: (0, QI.default)("rangeslider__labels"),
              children: II
            })
          })), sI.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, sI
        }
        return RI = eI, (sI = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new gI.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var II = this,
              RI = this.props,
              sI = RI.value,
              WI = RI.orientation,
              TI = RI.className,
              eI = RI.tooltip,
              gI = RI.reverse,
              MI = RI.labels,
              lI = RI.min,
              AI = RI.max,
              zI = RI.handleLabel,
              JI = this.state.active,
              qI = bI.orientation[WI].dimension,
              XI = gI ? bI.orientation[WI].reverseDirection : bI.orientation[WI].direction,
              wI = this.getPositionFromValue(sI),
              EI = this.coordinates(wI),
              xI = kI({}, qI, "".concat(EI.fill, "px")),
              SI = kI({}, XI, "".concat(EI.handle, "px")),
              HI = eI && JI,
              pI = [],
              vI = Object.keys(MI);
            if (vI.length > 0) {
              var KI, rI = cI(vI = vI.sort((function(II, RI) {
                return gI ? II - RI : RI - II
              })));
              try {
                for (rI.s(); !(KI = rI.n()).done;) {
                  var dI = KI.value,
                    jI = this.getPositionFromValue(dI),
                    nI = this.coordinates(jI),
                    ZI = kI({}, XI, "".concat(nI.label, "px"));
                  pI.push((0, OI.jsx)("li", {
                    className: (0, QI.default)("rangeslider__label-item"),
                    "data-value": dI,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: ZI,
                    children: this.props.labels[dI]
                  }, dI))
                }
              } catch (LI) {
                rI.e(LI)
              } finally {
                rI.f()
              }
            }
            return (0, OI.jsxs)("div", {
              ref: function(RI) {
                II.slider = RI
              },
              className: (0, QI.default)("rangeslider", "rangeslider-".concat(WI), {
                "rangeslider-reverse": gI
              }, TI),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": lI,
              "aria-valuemax": AI,
              "aria-valuenow": sI,
              "aria-orientation": WI,
              children: [(0, OI.jsx)("div", {
                className: "rangeslider__fill",
                style: xI
              }), (0, OI.jsxs)("div", {
                ref: function(RI) {
                  II.handle = RI
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: SI,
                tabIndex: 0,
                children: [HI && (0, OI.jsx)("div", {
                  ref: function(RI) {
                    II.tooltip = RI
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, OI.jsx)("span", {
                    children: this.handleFormat(sI)
                  })
                }), (0, OI.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: zI
                })]
              }), MI && this.renderLabels(pI)]
            })
          }
        }]) && JI(RI.prototype, sI), WI && JI(RI, WI), Object.defineProperty(RI, "prototype", {
          writable: !1
        }), eI
      }(TI.Component);
    kI(xI, "propTypes", {
      min: eI.default.number,
      max: eI.default.number,
      step: eI.default.number,
      value: eI.default.number,
      orientation: eI.default.string,
      tooltip: eI.default.bool,
      reverse: eI.default.bool,
      labels: eI.default.object,
      handleLabel: eI.default.string,
      format: eI.default.func,
      onChangeStart: eI.default.func,
      onChange: eI.default.func,
      onChangeComplete: eI.default.func
    }), kI(xI, "defaultProps", {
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
    var SI = xI;
    RI.default = SI
  },
  6661: (II, RI, sI) => {
    var WI;
    RI.c = void 0;
    var QI = ((WI = sI(6667)) && WI.__esModule ? WI : {
      default: WI
    }).default;
    RI.c = QI
  },
  6672: (II, RI) => {
    Object.defineProperty(RI, "__esModule", {
      value: !0
    }), RI.capitalize = function(II) {
      return II.charAt(0).toUpperCase() + II.substr(1)
    }, RI.clamp = function(II, RI, sI) {
      return Math.min(Math.max(II, RI), sI)
    }
  },
  6624: (II, RI, sI) => {
    var WI = sI(6633);

    function QI() {}

    function TI() {}
    TI.resetWarningCache = QI, II.exports = function() {
      function II(II, RI, sI, QI, TI, eI) {
        if (eI !== WI) {
          var gI = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw gI.name = "Invariant Violation", gI
        }
      }

      function RI() {
        return II
      }
      II.isRequired = II;
      var sI = {
        array: II,
        bigint: II,
        bool: II,
        func: II,
        number: II,
        object: II,
        string: II,
        symbol: II,
        any: II,
        arrayOf: RI,
        element: II,
        elementType: II,
        instanceOf: RI,
        node: II,
        objectOf: RI,
        oneOf: RI,
        oneOfType: RI,
        shape: RI,
        exact: RI,
        checkPropTypes: TI,
        resetWarningCache: QI
      };
      return sI.PropTypes = sI, sI
    }
  },
  6619: (II, RI, sI) => {
    II.exports = sI(6624)()
  },
  6633: II => {
    II.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  6669: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => pI
    });
    var WI = function() {
        if ("undefined" !== typeof Map) return Map;

        function II(II, RI) {
          var sI = -1;
          return II.some((function(II, WI) {
            return II[0] === RI && (sI = WI, !0)
          })), sI
        }
        return function() {
          function RI() {
            this.__entries__ = []
          }
          return Object.defineProperty(RI.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), RI.prototype.get = function(RI) {
            var sI = II(this.__entries__, RI),
              WI = this.__entries__[sI];
            return WI && WI[1]
          }, RI.prototype.set = function(RI, sI) {
            var WI = II(this.__entries__, RI);
            ~WI ? this.__entries__[WI][1] = sI : this.__entries__.push([RI, sI])
          }, RI.prototype.delete = function(RI) {
            var sI = this.__entries__,
              WI = II(sI, RI);
            ~WI && sI.splice(WI, 1)
          }, RI.prototype.has = function(RI) {
            return !!~II(this.__entries__, RI)
          }, RI.prototype.clear = function() {
            this.__entries__.splice(0)
          }, RI.prototype.forEach = function(II, RI) {
            void 0 === RI && (RI = null);
            for (var sI = 0, WI = this.__entries__; sI < WI.length; sI++) {
              var QI = WI[sI];
              II.call(RI, QI[1], QI[0])
            }
          }, RI
        }()
      }(),
      QI = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      TI = "undefined" !== typeof sI.g && sI.g.Math === Math ? sI.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      eI = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(TI) : function(II) {
        return setTimeout((function() {
          return II(Date.now())
        }), 1e3 / 60)
      };
    var gI = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      MI = "undefined" !== typeof MutationObserver,
      OI = function() {
        function II() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(II, RI) {
            var sI = !1,
              WI = !1,
              QI = 0;

            function TI() {
              sI && (sI = !1, II()), WI && MI()
            }

            function gI() {
              eI(TI)
            }

            function MI() {
              var II = Date.now();
              if (sI) {
                if (II - QI < 2) return;
                WI = !0
              } else sI = !0, WI = !1, setTimeout(gI, RI);
              QI = II
            }
            return MI
          }(this.refresh.bind(this), 20)
        }
        return II.prototype.addObserver = function(II) {
          ~this.observers_.indexOf(II) || this.observers_.push(II), this.connected_ || this.connect_()
        }, II.prototype.removeObserver = function(II) {
          var RI = this.observers_,
            sI = RI.indexOf(II);
          ~sI && RI.splice(sI, 1), !RI.length && this.connected_ && this.disconnect_()
        }, II.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, II.prototype.updateObservers_ = function() {
          var II = this.observers_.filter((function(II) {
            return II.gatherActive(), II.hasActive()
          }));
          return II.forEach((function(II) {
            return II.broadcastActive()
          })), II.length > 0
        }, II.prototype.connect_ = function() {
          QI && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), MI ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, II.prototype.disconnect_ = function() {
          QI && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, II.prototype.onTransitionEnd_ = function(II) {
          var RI = II.propertyName,
            sI = void 0 === RI ? "" : RI;
          gI.some((function(II) {
            return !!~sI.indexOf(II)
          })) && this.refresh()
        }, II.getInstance = function() {
          return this.instance_ || (this.instance_ = new II), this.instance_
        }, II.instance_ = null, II
      }(),
      lI = function(II, RI) {
        for (var sI = 0, WI = Object.keys(RI); sI < WI.length; sI++) {
          var QI = WI[sI];
          Object.defineProperty(II, QI, {
            value: RI[QI],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return II
      },
      AI = function(II) {
        return II && II.ownerDocument && II.ownerDocument.defaultView || TI
      },
      cI = EI(0, 0, 0, 0);

    function zI(II) {
      return parseFloat(II) || 0
    }

    function JI(II) {
      for (var RI = [], sI = 1; sI < arguments.length; sI++) RI[sI - 1] = arguments[sI];
      return RI.reduce((function(RI, sI) {
        return RI + zI(II["border-" + sI + "-width"])
      }), 0)
    }

    function qI(II) {
      var RI = II.clientWidth,
        sI = II.clientHeight;
      if (!RI && !sI) return cI;
      var WI = AI(II).getComputedStyle(II),
        QI = function(II) {
          for (var RI = {}, sI = 0, WI = ["top", "right", "bottom", "left"]; sI < WI.length; sI++) {
            var QI = WI[sI],
              TI = II["padding-" + QI];
            RI[QI] = zI(TI)
          }
          return RI
        }(WI),
        TI = QI.left + QI.right,
        eI = QI.top + QI.bottom,
        gI = zI(WI.width),
        MI = zI(WI.height);
      if ("border-box" === WI.boxSizing && (Math.round(gI + TI) !== RI && (gI -= JI(WI, "left", "right") + TI), Math.round(MI + eI) !== sI && (MI -= JI(WI, "top", "bottom") + eI)), ! function(II) {
          return II === AI(II).document.documentElement
        }(II)) {
        var OI = Math.round(gI + TI) - RI,
          lI = Math.round(MI + eI) - sI;
        1 !== Math.abs(OI) && (gI -= OI), 1 !== Math.abs(lI) && (MI -= lI)
      }
      return EI(QI.left, QI.top, gI, MI)
    }
    var XI = "undefined" !== typeof SVGGraphicsElement ? function(II) {
      return II instanceof AI(II).SVGGraphicsElement
    } : function(II) {
      return II instanceof AI(II).SVGElement && "function" === typeof II.getBBox
    };

    function wI(II) {
      return QI ? XI(II) ? function(II) {
        var RI = II.getBBox();
        return EI(0, 0, RI.width, RI.height)
      }(II) : qI(II) : cI
    }

    function EI(II, RI, sI, WI) {
      return {
        x: II,
        y: RI,
        width: sI,
        height: WI
      }
    }
    var kI = function() {
        function II(II) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = EI(0, 0, 0, 0), this.target = II
        }
        return II.prototype.isActive = function() {
          var II = wI(this.target);
          return this.contentRect_ = II, II.width !== this.broadcastWidth || II.height !== this.broadcastHeight
        }, II.prototype.broadcastRect = function() {
          var II = this.contentRect_;
          return this.broadcastWidth = II.width, this.broadcastHeight = II.height, II
        }, II
      }(),
      bI = function(II, RI) {
        var sI = function(II) {
          var RI = II.x,
            sI = II.y,
            WI = II.width,
            QI = II.height,
            TI = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            eI = Object.create(TI.prototype);
          return lI(eI, {
            x: RI,
            y: sI,
            width: WI,
            height: QI,
            top: sI,
            right: RI + WI,
            bottom: QI + sI,
            left: RI
          }), eI
        }(RI);
        lI(this, {
          target: II,
          contentRect: sI
        })
      },
      xI = function() {
        function II(II, RI, sI) {
          if (this.activeObservations_ = [], this.observations_ = new WI, "function" !== typeof II) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = II, this.controller_ = RI, this.callbackCtx_ = sI
        }
        return II.prototype.observe = function(II) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(II instanceof AI(II).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var RI = this.observations_;
            RI.has(II) || (RI.set(II, new kI(II)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, II.prototype.unobserve = function(II) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(II instanceof AI(II).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var RI = this.observations_;
            RI.has(II) && (RI.delete(II), RI.size || this.controller_.removeObserver(this))
          }
        }, II.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, II.prototype.gatherActive = function() {
          var II = this;
          this.clearActive(), this.observations_.forEach((function(RI) {
            RI.isActive() && II.activeObservations_.push(RI)
          }))
        }, II.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var II = this.callbackCtx_,
              RI = this.activeObservations_.map((function(II) {
                return new bI(II.target, II.broadcastRect())
              }));
            this.callback_.call(II, RI, II), this.clearActive()
          }
        }, II.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, II.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, II
      }(),
      SI = "undefined" !== typeof WeakMap ? new WeakMap : new WI,
      HI = function II(RI) {
        if (!(this instanceof II)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var sI = OI.getInstance(),
          WI = new xI(RI, sI, this);
        SI.set(this, WI)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(II) {
      HI.prototype[II] = function() {
        var RI;
        return (RI = SI.get(this))[II].apply(RI, arguments)
      }
    }));
    const pI = "undefined" !== typeof TI.ResizeObserver ? TI.ResizeObserver : HI
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);