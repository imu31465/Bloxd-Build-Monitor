export const id = 159;
export const ids = [159];
export const modules = {
  9938: (II, JI, iI) => {
    function pI(II) {
      return pI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, pI(II)
    }
    Object.defineProperty(JI, "__esModule", {
      value: !0
    }), JI.default = void 0;
    var rI = xI(iI(1427)),
      mI = function(II, JI) {
        if (!JI && II && II.__esModule) return II;
        if (null === II || "object" !== pI(II) && "function" !== typeof II) return {
          default: II
        };
        var iI = uI(JI);
        if (iI && iI.has(II)) return iI.get(II);
        var rI = {},
          mI = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var EI in II)
          if ("default" !== EI && Object.prototype.hasOwnProperty.call(II, EI)) {
            var gI = mI ? Object.getOwnPropertyDescriptor(II, EI) : null;
            gI && (gI.get || gI.set) ? Object.defineProperty(rI, EI, gI) : rI[EI] = II[EI]
          } rI.default = II, iI && iI.set(II, rI);
        return rI
      }(iI(66)),
      EI = xI(iI(8036)),
      gI = xI(iI(9944)),
      wI = iI(9949),
      MI = iI(1453);

    function uI(II) {
      if ("function" !== typeof WeakMap) return null;
      var JI = new WeakMap,
        iI = new WeakMap;
      return (uI = function(II) {
        return II ? iI : JI
      })(II)
    }

    function xI(II) {
      return II && II.__esModule ? II : {
        default: II
      }
    }

    function kI(II, JI) {
      var iI = "undefined" !== typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
      if (!iI) {
        if (Array.isArray(II) || (iI = function(II, JI) {
            if (!II) return;
            if ("string" === typeof II) return eI(II, JI);
            var iI = Object.prototype.toString.call(II).slice(8, -1);
            "Object" === iI && II.constructor && (iI = II.constructor.name);
            if ("Map" === iI || "Set" === iI) return Array.from(II);
            if ("Arguments" === iI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(iI)) return eI(II, JI)
          }(II)) || JI && II && "number" === typeof II.length) {
          iI && (II = iI);
          var pI = 0,
            rI = function() {};
          return {
            s: rI,
            n: function() {
              return pI >= II.length ? {
                done: !0
              } : {
                done: !1,
                value: II[pI++]
              }
            },
            e: function(II) {
              throw II
            },
            f: rI
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var mI, EI = !0,
        gI = !1;
      return {
        s: function() {
          iI = iI.call(II)
        },
        n: function() {
          var II = iI.next();
          return EI = II.done, II
        },
        e: function(II) {
          gI = !0, mI = II
        },
        f: function() {
          try {
            EI || null == iI.return || iI.return()
          } finally {
            if (gI) throw mI
          }
        }
      }
    }

    function eI(II, JI) {
      (null == JI || JI > II.length) && (JI = II.length);
      for (var iI = 0, pI = new Array(JI); iI < JI; iI++) pI[iI] = II[iI];
      return pI
    }

    function PI(II, JI) {
      for (var iI = 0; iI < JI.length; iI++) {
        var pI = JI[iI];
        pI.enumerable = pI.enumerable || !1, pI.configurable = !0, "value" in pI && (pI.writable = !0), Object.defineProperty(II, pI.key, pI)
      }
    }

    function DI(II, JI) {
      return DI = Object.setPrototypeOf || function(II, JI) {
        return II.__proto__ = JI, II
      }, DI(II, JI)
    }

    function LI(II) {
      var JI = function() {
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
        var iI, rI = HI(II);
        if (JI) {
          var mI = HI(this).constructor;
          iI = Reflect.construct(rI, arguments, mI)
        } else iI = rI.apply(this, arguments);
        return function(II, JI) {
          if (JI && ("object" === pI(JI) || "function" === typeof JI)) return JI;
          if (void 0 !== JI) throw new TypeError("Derived constructors may only return object or undefined");
          return XI(II)
        }(this, iI)
      }
    }

    function XI(II) {
      if (void 0 === II) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return II
    }

    function HI(II) {
      return HI = Object.setPrototypeOf ? Object.getPrototypeOf : function(II) {
        return II.__proto__ || Object.getPrototypeOf(II)
      }, HI(II)
    }

    function qI(II, JI, iI) {
      return JI in II ? Object.defineProperty(II, JI, {
        value: iI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[JI] = iI, II
    }
    var hI = {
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
      ZI = function(II) {
        ! function(II, JI) {
          if ("function" !== typeof JI && null !== JI) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(II, "prototype", {
            value: Object.create(JI && JI.prototype, {
              constructor: {
                value: II,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), JI && DI(II, JI)
        }(EI, II);
        var JI, iI, pI, mI = LI(EI);

        function EI(II, JI) {
          var iI;
          return function(II, JI) {
            if (!(II instanceof JI)) throw new TypeError("Cannot call a class as a function")
          }(this, EI), qI(XI(iI = mI.call(this, II, JI)), "handleFormat", (function(II) {
            var JI = iI.props.format;
            return JI ? JI(II) : II
          })), qI(XI(iI), "handleUpdate", (function() {
            if (iI.slider) {
              var II = iI.props.orientation,
                JI = (0, wI.capitalize)(hI.orientation[II].dimension),
                pI = iI.slider["offset".concat(JI)],
                rI = iI.handle["offset".concat(JI)];
              iI.setState({
                limit: pI - rI,
                grab: rI / 2
              })
            }
          })), qI(XI(iI), "handleStart", (function(II) {
            var JI = iI.props.onChangeStart;
            document.addEventListener("mousemove", iI.handleDrag), document.addEventListener("mouseup", iI.handleEnd), iI.setState({
              active: !0
            }, (function() {
              JI && JI(II)
            }))
          })), qI(XI(iI), "handleDrag", (function(II) {
            II.stopPropagation();
            var JI = iI.props.onChange,
              pI = II.target,
              rI = pI.className,
              mI = pI.classList,
              EI = pI.dataset;
            if (JI && "rangeslider__labels" !== rI) {
              var gI = iI.position(II);
              mI && mI.contains("rangeslider__label-item") && EI.value && (gI = parseFloat(EI.value)), JI && JI(gI, II)
            }
          })), qI(XI(iI), "handleEnd", (function(II) {
            var JI = iI.props.onChangeComplete;
            iI.setState({
              active: !1
            }, (function() {
              JI && JI(II)
            })), document.removeEventListener("mousemove", iI.handleDrag), document.removeEventListener("mouseup", iI.handleEnd)
          })), qI(XI(iI), "handleKeyDown", (function(II) {
            II.preventDefault();
            var JI, pI = II.keyCode,
              rI = iI.props,
              mI = rI.value,
              EI = rI.min,
              gI = rI.max,
              wI = rI.step,
              MI = rI.onChange;
            switch (pI) {
              case 38:
              case 39:
                JI = mI + wI > gI ? gI : mI + wI, MI && MI(JI, II);
                break;
              case 37:
              case 40:
                JI = mI - wI < EI ? EI : mI - wI, MI && MI(JI, II)
            }
          })), qI(XI(iI), "getPositionFromValue", (function(II) {
            var JI = iI.state.limit,
              pI = iI.props,
              rI = pI.min,
              mI = (II - rI) / (pI.max - rI);
            return Math.round(mI * JI)
          })), qI(XI(iI), "getValueFromPosition", (function(II) {
            var JI = iI.state.limit,
              pI = iI.props,
              rI = pI.orientation,
              mI = pI.min,
              EI = pI.max,
              gI = pI.step,
              MI = (0, wI.clamp)(II, 0, JI) / (JI || 1),
              uI = gI * Math.round(MI * (EI - mI) / gI),
              xI = "horizontal" === rI ? uI + mI : EI - uI;
            return (0, wI.clamp)(xI, mI, EI)
          })), qI(XI(iI), "position", (function(II) {
            var JI = iI.state.grab,
              pI = iI.props,
              rI = pI.orientation,
              mI = pI.reverse,
              EI = iI.slider,
              gI = hI.orientation[rI].coordinate,
              MI = mI ? hI.orientation[rI].reverseDirection : hI.orientation[rI].direction,
              uI = "client".concat((0, wI.capitalize)(gI)),
              xI = II.touches ? II.touches[0][uI] : II[uI],
              kI = EI.getBoundingClientRect()[MI],
              eI = mI ? kI - xI - JI : xI - kI - JI;
            return iI.getValueFromPosition(eI)
          })), qI(XI(iI), "coordinates", (function(II) {
            var JI = iI.state,
              pI = JI.limit,
              rI = JI.grab,
              mI = iI.props.orientation,
              EI = iI.getValueFromPosition(II),
              gI = iI.getPositionFromValue(EI),
              wI = "horizontal" === mI ? gI + rI : gI;
            return {
              fill: "horizontal" === mI ? wI : pI - wI,
              handle: wI,
              label: wI
            }
          })), qI(XI(iI), "renderLabels", (function(II) {
            return (0, MI.jsx)("ul", {
              ref: function(II) {
                iI.labels = II
              },
              className: (0, rI.default)("rangeslider__labels"),
              children: II
            })
          })), iI.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, iI
        }
        return JI = EI, (iI = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new gI.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var II = this,
              JI = this.props,
              iI = JI.value,
              pI = JI.orientation,
              mI = JI.className,
              EI = JI.tooltip,
              gI = JI.reverse,
              wI = JI.labels,
              uI = JI.min,
              xI = JI.max,
              eI = JI.handleLabel,
              PI = this.state.active,
              DI = hI.orientation[pI].dimension,
              LI = gI ? hI.orientation[pI].reverseDirection : hI.orientation[pI].direction,
              XI = this.getPositionFromValue(iI),
              HI = this.coordinates(XI),
              ZI = qI({}, DI, "".concat(HI.fill, "px")),
              KI = qI({}, LI, "".concat(HI.handle, "px")),
              yI = EI && PI,
              cI = [],
              nI = Object.keys(wI);
            if (nI.length > 0) {
              var CI, FI = kI(nI = nI.sort((function(II, JI) {
                return gI ? II - JI : JI - II
              })));
              try {
                for (FI.s(); !(CI = FI.n()).done;) {
                  var NI = CI.value,
                    AI = this.getPositionFromValue(NI),
                    VI = this.coordinates(AI),
                    bI = qI({}, LI, "".concat(VI.label, "px"));
                  cI.push((0, MI.jsx)("li", {
                    className: (0, rI.default)("rangeslider__label-item"),
                    "data-value": NI,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: bI,
                    children: this.props.labels[NI]
                  }, NI))
                }
              } catch (WI) {
                FI.e(WI)
              } finally {
                FI.f()
              }
            }
            return (0, MI.jsxs)("div", {
              ref: function(JI) {
                II.slider = JI
              },
              className: (0, rI.default)("rangeslider", "rangeslider-".concat(pI), {
                "rangeslider-reverse": gI
              }, mI),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": uI,
              "aria-valuemax": xI,
              "aria-valuenow": iI,
              "aria-orientation": pI,
              children: [(0, MI.jsx)("div", {
                className: "rangeslider__fill",
                style: ZI
              }), (0, MI.jsxs)("div", {
                ref: function(JI) {
                  II.handle = JI
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: KI,
                tabIndex: 0,
                children: [yI && (0, MI.jsx)("div", {
                  ref: function(JI) {
                    II.tooltip = JI
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, MI.jsx)("span", {
                    children: this.handleFormat(iI)
                  })
                }), (0, MI.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: eI
                })]
              }), wI && this.renderLabels(cI)]
            })
          }
        }]) && PI(JI.prototype, iI), pI && PI(JI, pI), Object.defineProperty(JI, "prototype", {
          writable: !1
        }), EI
      }(mI.Component);
    qI(ZI, "propTypes", {
      min: EI.default.number,
      max: EI.default.number,
      step: EI.default.number,
      value: EI.default.number,
      orientation: EI.default.string,
      tooltip: EI.default.bool,
      reverse: EI.default.bool,
      labels: EI.default.object,
      handleLabel: EI.default.string,
      format: EI.default.func,
      onChangeStart: EI.default.func,
      onChange: EI.default.func,
      onChangeComplete: EI.default.func
    }), qI(ZI, "defaultProps", {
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
    var KI = ZI;
    JI.default = KI
  },
  9934: (II, JI, iI) => {
    var pI;
    JI.e = void 0;
    var rI = ((pI = iI(9938)) && pI.__esModule ? pI : {
      default: pI
    }).default;
    JI.e = rI
  },
  9949: (II, JI) => {
    Object.defineProperty(JI, "__esModule", {
      value: !0
    }), JI.capitalize = function(II) {
      return II.charAt(0).toUpperCase() + II.substr(1)
    }, JI.clamp = function(II, JI, iI) {
      return Math.min(Math.max(II, JI), iI)
    }
  },
  8038: (II, JI, iI) => {
    var pI = iI(8047);

    function rI() {}

    function mI() {}
    mI.resetWarningCache = rI, II.exports = function() {
      function II(II, JI, iI, rI, mI, EI) {
        if (EI !== pI) {
          var gI = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw gI.name = "Invariant Violation", gI
        }
      }

      function JI() {
        return II
      }
      II.isRequired = II;
      var iI = {
        array: II,
        bigint: II,
        bool: II,
        func: II,
        number: II,
        object: II,
        string: II,
        symbol: II,
        any: II,
        arrayOf: JI,
        element: II,
        elementType: II,
        instanceOf: JI,
        node: II,
        objectOf: JI,
        oneOf: JI,
        oneOfType: JI,
        shape: JI,
        exact: JI,
        checkPropTypes: mI,
        resetWarningCache: rI
      };
      return iI.PropTypes = iI, iI
    }
  },
  8036: (II, JI, iI) => {
    II.exports = iI(8038)()
  },
  8047: II => {
    II.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9944: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => cI
    });
    var pI = function() {
        if ("undefined" !== typeof Map) return Map;

        function II(II, JI) {
          var iI = -1;
          return II.some((function(II, pI) {
            return II[0] === JI && (iI = pI, !0)
          })), iI
        }
        return function() {
          function JI() {
            this.__entries__ = []
          }
          return Object.defineProperty(JI.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), JI.prototype.get = function(JI) {
            var iI = II(this.__entries__, JI),
              pI = this.__entries__[iI];
            return pI && pI[1]
          }, JI.prototype.set = function(JI, iI) {
            var pI = II(this.__entries__, JI);
            ~pI ? this.__entries__[pI][1] = iI : this.__entries__.push([JI, iI])
          }, JI.prototype.delete = function(JI) {
            var iI = this.__entries__,
              pI = II(iI, JI);
            ~pI && iI.splice(pI, 1)
          }, JI.prototype.has = function(JI) {
            return !!~II(this.__entries__, JI)
          }, JI.prototype.clear = function() {
            this.__entries__.splice(0)
          }, JI.prototype.forEach = function(II, JI) {
            void 0 === JI && (JI = null);
            for (var iI = 0, pI = this.__entries__; iI < pI.length; iI++) {
              var rI = pI[iI];
              II.call(JI, rI[1], rI[0])
            }
          }, JI
        }()
      }(),
      rI = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      mI = "undefined" !== typeof iI.g && iI.g.Math === Math ? iI.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      EI = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(mI) : function(II) {
        return setTimeout((function() {
          return II(Date.now())
        }), 1e3 / 60)
      };
    var gI = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      wI = "undefined" !== typeof MutationObserver,
      MI = function() {
        function II() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(II, JI) {
            var iI = !1,
              pI = !1,
              rI = 0;

            function mI() {
              iI && (iI = !1, II()), pI && wI()
            }

            function gI() {
              EI(mI)
            }

            function wI() {
              var II = Date.now();
              if (iI) {
                if (II - rI < 2) return;
                pI = !0
              } else iI = !0, pI = !1, setTimeout(gI, JI);
              rI = II
            }
            return wI
          }(this.refresh.bind(this), 20)
        }
        return II.prototype.addObserver = function(II) {
          ~this.observers_.indexOf(II) || this.observers_.push(II), this.connected_ || this.connect_()
        }, II.prototype.removeObserver = function(II) {
          var JI = this.observers_,
            iI = JI.indexOf(II);
          ~iI && JI.splice(iI, 1), !JI.length && this.connected_ && this.disconnect_()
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
          rI && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), wI ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, II.prototype.disconnect_ = function() {
          rI && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, II.prototype.onTransitionEnd_ = function(II) {
          var JI = II.propertyName,
            iI = void 0 === JI ? "" : JI;
          gI.some((function(II) {
            return !!~iI.indexOf(II)
          })) && this.refresh()
        }, II.getInstance = function() {
          return this.instance_ || (this.instance_ = new II), this.instance_
        }, II.instance_ = null, II
      }(),
      uI = function(II, JI) {
        for (var iI = 0, pI = Object.keys(JI); iI < pI.length; iI++) {
          var rI = pI[iI];
          Object.defineProperty(II, rI, {
            value: JI[rI],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return II
      },
      xI = function(II) {
        return II && II.ownerDocument && II.ownerDocument.defaultView || mI
      },
      kI = HI(0, 0, 0, 0);

    function eI(II) {
      return parseFloat(II) || 0
    }

    function PI(II) {
      for (var JI = [], iI = 1; iI < arguments.length; iI++) JI[iI - 1] = arguments[iI];
      return JI.reduce((function(JI, iI) {
        return JI + eI(II["border-" + iI + "-width"])
      }), 0)
    }

    function DI(II) {
      var JI = II.clientWidth,
        iI = II.clientHeight;
      if (!JI && !iI) return kI;
      var pI = xI(II).getComputedStyle(II),
        rI = function(II) {
          for (var JI = {}, iI = 0, pI = ["top", "right", "bottom", "left"]; iI < pI.length; iI++) {
            var rI = pI[iI],
              mI = II["padding-" + rI];
            JI[rI] = eI(mI)
          }
          return JI
        }(pI),
        mI = rI.left + rI.right,
        EI = rI.top + rI.bottom,
        gI = eI(pI.width),
        wI = eI(pI.height);
      if ("border-box" === pI.boxSizing && (Math.round(gI + mI) !== JI && (gI -= PI(pI, "left", "right") + mI), Math.round(wI + EI) !== iI && (wI -= PI(pI, "top", "bottom") + EI)), ! function(II) {
          return II === xI(II).document.documentElement
        }(II)) {
        var MI = Math.round(gI + mI) - JI,
          uI = Math.round(wI + EI) - iI;
        1 !== Math.abs(MI) && (gI -= MI), 1 !== Math.abs(uI) && (wI -= uI)
      }
      return HI(rI.left, rI.top, gI, wI)
    }
    var LI = "undefined" !== typeof SVGGraphicsElement ? function(II) {
      return II instanceof xI(II).SVGGraphicsElement
    } : function(II) {
      return II instanceof xI(II).SVGElement && "function" === typeof II.getBBox
    };

    function XI(II) {
      return rI ? LI(II) ? function(II) {
        var JI = II.getBBox();
        return HI(0, 0, JI.width, JI.height)
      }(II) : DI(II) : kI
    }

    function HI(II, JI, iI, pI) {
      return {
        x: II,
        y: JI,
        width: iI,
        height: pI
      }
    }
    var qI = function() {
        function II(II) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = HI(0, 0, 0, 0), this.target = II
        }
        return II.prototype.isActive = function() {
          var II = XI(this.target);
          return this.contentRect_ = II, II.width !== this.broadcastWidth || II.height !== this.broadcastHeight
        }, II.prototype.broadcastRect = function() {
          var II = this.contentRect_;
          return this.broadcastWidth = II.width, this.broadcastHeight = II.height, II
        }, II
      }(),
      hI = function(II, JI) {
        var iI = function(II) {
          var JI = II.x,
            iI = II.y,
            pI = II.width,
            rI = II.height,
            mI = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            EI = Object.create(mI.prototype);
          return uI(EI, {
            x: JI,
            y: iI,
            width: pI,
            height: rI,
            top: iI,
            right: JI + pI,
            bottom: rI + iI,
            left: JI
          }), EI
        }(JI);
        uI(this, {
          target: II,
          contentRect: iI
        })
      },
      ZI = function() {
        function II(II, JI, iI) {
          if (this.activeObservations_ = [], this.observations_ = new pI, "function" !== typeof II) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = II, this.controller_ = JI, this.callbackCtx_ = iI
        }
        return II.prototype.observe = function(II) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(II instanceof xI(II).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var JI = this.observations_;
            JI.has(II) || (JI.set(II, new qI(II)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, II.prototype.unobserve = function(II) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(II instanceof xI(II).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var JI = this.observations_;
            JI.has(II) && (JI.delete(II), JI.size || this.controller_.removeObserver(this))
          }
        }, II.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, II.prototype.gatherActive = function() {
          var II = this;
          this.clearActive(), this.observations_.forEach((function(JI) {
            JI.isActive() && II.activeObservations_.push(JI)
          }))
        }, II.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var II = this.callbackCtx_,
              JI = this.activeObservations_.map((function(II) {
                return new hI(II.target, II.broadcastRect())
              }));
            this.callback_.call(II, JI, II), this.clearActive()
          }
        }, II.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, II.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, II
      }(),
      KI = "undefined" !== typeof WeakMap ? new WeakMap : new pI,
      yI = function II(JI) {
        if (!(this instanceof II)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var iI = MI.getInstance(),
          pI = new ZI(JI, iI, this);
        KI.set(this, pI)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(II) {
      yI.prototype[II] = function() {
        var JI;
        return (JI = KI.get(this))[II].apply(JI, arguments)
      }
    }));
    const cI = "undefined" !== typeof mI.ResizeObserver ? mI.ResizeObserver : yI
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);