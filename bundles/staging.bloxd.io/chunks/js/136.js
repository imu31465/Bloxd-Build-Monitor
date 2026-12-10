export const id = 136;
export const ids = [136];
export const modules = {
  7428: (NN, nN, eN) => {
    function tN(NN) {
      return tN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, tN(NN)
    }
    Object.defineProperty(nN, "__esModule", {
      value: !0
    }), nN.default = void 0;
    var ON = rN(eN(1354)),
      VN = function(NN, nN) {
        if (!nN && NN && NN.__esModule) return NN;
        if (null === NN || "object" !== tN(NN) && "function" !== typeof NN) return {
          default: NN
        };
        var eN = fN(nN);
        if (eN && eN.has(NN)) return eN.get(NN);
        var ON = {},
          VN = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var uN in NN)
          if ("default" !== uN && Object.prototype.hasOwnProperty.call(NN, uN)) {
            var KN = VN ? Object.getOwnPropertyDescriptor(NN, uN) : null;
            KN && (KN.get || KN.set) ? Object.defineProperty(ON, uN, KN) : ON[uN] = NN[uN]
          } ON.default = NN, eN && eN.set(NN, ON);
        return ON
      }(eN(77)),
      uN = rN(eN(7385)),
      KN = rN(eN(7436)),
      HN = eN(7439),
      FN = eN(1521);

    function fN(NN) {
      if ("function" !== typeof WeakMap) return null;
      var nN = new WeakMap,
        eN = new WeakMap;
      return (fN = function(NN) {
        return NN ? eN : nN
      })(NN)
    }

    function rN(NN) {
      return NN && NN.__esModule ? NN : {
        default: NN
      }
    }

    function dN(NN, nN) {
      var eN = "undefined" !== typeof Symbol && NN[Symbol.iterator] || NN["@@iterator"];
      if (!eN) {
        if (Array.isArray(NN) || (eN = function(NN, nN) {
            if (!NN) return;
            if ("string" === typeof NN) return LN(NN, nN);
            var eN = Object.prototype.toString.call(NN).slice(8, -1);
            "Object" === eN && NN.constructor && (eN = NN.constructor.name);
            if ("Map" === eN || "Set" === eN) return Array.from(NN);
            if ("Arguments" === eN || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eN)) return LN(NN, nN)
          }(NN)) || nN && NN && "number" === typeof NN.length) {
          eN && (NN = eN);
          var tN = 0,
            ON = function() {};
          return {
            s: ON,
            n: function() {
              return tN >= NN.length ? {
                done: !0
              } : {
                done: !1,
                value: NN[tN++]
              }
            },
            e: function(NN) {
              throw NN
            },
            f: ON
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var VN, uN = !0,
        KN = !1;
      return {
        s: function() {
          eN = eN.call(NN)
        },
        n: function() {
          var NN = eN.next();
          return uN = NN.done, NN
        },
        e: function(NN) {
          KN = !0, VN = NN
        },
        f: function() {
          try {
            uN || null == eN.return || eN.return()
          } finally {
            if (KN) throw VN
          }
        }
      }
    }

    function LN(NN, nN) {
      (null == nN || nN > NN.length) && (nN = NN.length);
      for (var eN = 0, tN = new Array(nN); eN < nN; eN++) tN[eN] = NN[eN];
      return tN
    }

    function BN(NN, nN) {
      for (var eN = 0; eN < nN.length; eN++) {
        var tN = nN[eN];
        tN.enumerable = tN.enumerable || !1, tN.configurable = !0, "value" in tN && (tN.writable = !0), Object.defineProperty(NN, tN.key, tN)
      }
    }

    function jN(NN, nN) {
      return jN = Object.setPrototypeOf || function(NN, nN) {
        return NN.__proto__ = nN, NN
      }, jN(NN, nN)
    }

    function TN(NN) {
      var nN = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (NN) {
          return !1
        }
      }();
      return function() {
        var eN, ON = RN(NN);
        if (nN) {
          var VN = RN(this).constructor;
          eN = Reflect.construct(ON, arguments, VN)
        } else eN = ON.apply(this, arguments);
        return function(NN, nN) {
          if (nN && ("object" === tN(nN) || "function" === typeof nN)) return nN;
          if (void 0 !== nN) throw new TypeError("Derived constructors may only return object or undefined");
          return hN(NN)
        }(this, eN)
      }
    }

    function hN(NN) {
      if (void 0 === NN) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return NN
    }

    function RN(NN) {
      return RN = Object.setPrototypeOf ? Object.getPrototypeOf : function(NN) {
        return NN.__proto__ || Object.getPrototypeOf(NN)
      }, RN(NN)
    }

    function XN(NN, nN, eN) {
      return nN in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }
    var YN = {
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
      gN = function(NN) {
        ! function(NN, nN) {
          if ("function" !== typeof nN && null !== nN) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(NN, "prototype", {
            value: Object.create(nN && nN.prototype, {
              constructor: {
                value: NN,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), nN && jN(NN, nN)
        }(uN, NN);
        var nN, eN, tN, VN = TN(uN);

        function uN(NN, nN) {
          var eN;
          return function(NN, nN) {
            if (!(NN instanceof nN)) throw new TypeError("Cannot call a class as a function")
          }(this, uN), XN(hN(eN = VN.call(this, NN, nN)), "handleFormat", (function(NN) {
            var nN = eN.props.format;
            return nN ? nN(NN) : NN
          })), XN(hN(eN), "handleUpdate", (function() {
            if (eN.slider) {
              var NN = eN.props.orientation,
                nN = (0, HN.capitalize)(YN.orientation[NN].dimension),
                tN = eN.slider["offset".concat(nN)],
                ON = eN.handle["offset".concat(nN)];
              eN.setState({
                limit: tN - ON,
                grab: ON / 2
              })
            }
          })), XN(hN(eN), "handleStart", (function(NN) {
            var nN = eN.props.onChangeStart;
            document.addEventListener("mousemove", eN.handleDrag), document.addEventListener("mouseup", eN.handleEnd), eN.setState({
              active: !0
            }, (function() {
              nN && nN(NN)
            }))
          })), XN(hN(eN), "handleDrag", (function(NN) {
            NN.stopPropagation();
            var nN = eN.props.onChange,
              tN = NN.target,
              ON = tN.className,
              VN = tN.classList,
              uN = tN.dataset;
            if (nN && "rangeslider__labels" !== ON) {
              var KN = eN.position(NN);
              VN && VN.contains("rangeslider__label-item") && uN.value && (KN = parseFloat(uN.value)), nN && nN(KN, NN)
            }
          })), XN(hN(eN), "handleEnd", (function(NN) {
            var nN = eN.props.onChangeComplete;
            eN.setState({
              active: !1
            }, (function() {
              nN && nN(NN)
            })), document.removeEventListener("mousemove", eN.handleDrag), document.removeEventListener("mouseup", eN.handleEnd)
          })), XN(hN(eN), "handleKeyDown", (function(NN) {
            NN.preventDefault();
            var nN, tN = NN.keyCode,
              ON = eN.props,
              VN = ON.value,
              uN = ON.min,
              KN = ON.max,
              HN = ON.step,
              FN = ON.onChange;
            switch (tN) {
              case 38:
              case 39:
                nN = VN + HN > KN ? KN : VN + HN, FN && FN(nN, NN);
                break;
              case 37:
              case 40:
                nN = VN - HN < uN ? uN : VN - HN, FN && FN(nN, NN)
            }
          })), XN(hN(eN), "getPositionFromValue", (function(NN) {
            var nN = eN.state.limit,
              tN = eN.props,
              ON = tN.min,
              VN = (NN - ON) / (tN.max - ON);
            return Math.round(VN * nN)
          })), XN(hN(eN), "getValueFromPosition", (function(NN) {
            var nN = eN.state.limit,
              tN = eN.props,
              ON = tN.orientation,
              VN = tN.min,
              uN = tN.max,
              KN = tN.step,
              FN = (0, HN.clamp)(NN, 0, nN) / (nN || 1),
              fN = KN * Math.round(FN * (uN - VN) / KN),
              rN = "horizontal" === ON ? fN + VN : uN - fN;
            return (0, HN.clamp)(rN, VN, uN)
          })), XN(hN(eN), "position", (function(NN) {
            var nN = eN.state.grab,
              tN = eN.props,
              ON = tN.orientation,
              VN = tN.reverse,
              uN = eN.slider,
              KN = YN.orientation[ON].coordinate,
              FN = VN ? YN.orientation[ON].reverseDirection : YN.orientation[ON].direction,
              fN = "client".concat((0, HN.capitalize)(KN)),
              rN = NN.touches ? NN.touches[0][fN] : NN[fN],
              dN = uN.getBoundingClientRect()[FN],
              LN = VN ? dN - rN - nN : rN - dN - nN;
            return eN.getValueFromPosition(LN)
          })), XN(hN(eN), "coordinates", (function(NN) {
            var nN = eN.state,
              tN = nN.limit,
              ON = nN.grab,
              VN = eN.props.orientation,
              uN = eN.getValueFromPosition(NN),
              KN = eN.getPositionFromValue(uN),
              HN = "horizontal" === VN ? KN + ON : KN;
            return {
              fill: "horizontal" === VN ? HN : tN - HN,
              handle: HN,
              label: HN
            }
          })), XN(hN(eN), "renderLabels", (function(NN) {
            return (0, FN.jsx)("ul", {
              ref: function(NN) {
                eN.labels = NN
              },
              className: (0, ON.default)("rangeslider__labels"),
              children: NN
            })
          })), eN.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, eN
        }
        return nN = uN, (eN = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new KN.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var NN = this,
              nN = this.props,
              eN = nN.value,
              tN = nN.orientation,
              VN = nN.className,
              uN = nN.tooltip,
              KN = nN.reverse,
              HN = nN.labels,
              fN = nN.min,
              rN = nN.max,
              LN = nN.handleLabel,
              BN = this.state.active,
              jN = YN.orientation[tN].dimension,
              TN = KN ? YN.orientation[tN].reverseDirection : YN.orientation[tN].direction,
              hN = this.getPositionFromValue(eN),
              RN = this.coordinates(hN),
              gN = XN({}, jN, "".concat(RN.fill, "px")),
              JN = XN({}, TN, "".concat(RN.handle, "px")),
              iN = uN && BN,
              wN = [],
              ZN = Object.keys(HN);
            if (ZN.length > 0) {
              var bN, GN = dN(ZN = ZN.sort((function(NN, nN) {
                return KN ? NN - nN : nN - NN
              })));
              try {
                for (GN.s(); !(bN = GN.n()).done;) {
                  var sN = bN.value,
                    cN = this.getPositionFromValue(sN),
                    oN = this.coordinates(cN),
                    yN = XN({}, TN, "".concat(oN.label, "px"));
                  wN.push((0, FN.jsx)("li", {
                    className: (0, ON.default)("rangeslider__label-item"),
                    "data-value": sN,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: yN,
                    children: this.props.labels[sN]
                  }, sN))
                }
              } catch (CN) {
                GN.e(CN)
              } finally {
                GN.f()
              }
            }
            return (0, FN.jsxs)("div", {
              ref: function(nN) {
                NN.slider = nN
              },
              className: (0, ON.default)("rangeslider", "rangeslider-".concat(tN), {
                "rangeslider-reverse": KN
              }, VN),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": fN,
              "aria-valuemax": rN,
              "aria-valuenow": eN,
              "aria-orientation": tN,
              children: [(0, FN.jsx)("div", {
                className: "rangeslider__fill",
                style: gN
              }), (0, FN.jsxs)("div", {
                ref: function(nN) {
                  NN.handle = nN
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: JN,
                tabIndex: 0,
                children: [iN && (0, FN.jsx)("div", {
                  ref: function(nN) {
                    NN.tooltip = nN
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, FN.jsx)("span", {
                    children: this.handleFormat(eN)
                  })
                }), (0, FN.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: LN
                })]
              }), HN && this.renderLabels(wN)]
            })
          }
        }]) && BN(nN.prototype, eN), tN && BN(nN, tN), Object.defineProperty(nN, "prototype", {
          writable: !1
        }), uN
      }(VN.Component);
    XN(gN, "propTypes", {
      min: uN.default.number,
      max: uN.default.number,
      step: uN.default.number,
      value: uN.default.number,
      orientation: uN.default.string,
      tooltip: uN.default.bool,
      reverse: uN.default.bool,
      labels: uN.default.object,
      handleLabel: uN.default.string,
      format: uN.default.func,
      onChangeStart: uN.default.func,
      onChange: uN.default.func,
      onChangeComplete: uN.default.func
    }), XN(gN, "defaultProps", {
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
    var JN = gN;
    nN.default = JN
  },
  7425: (NN, nN, eN) => {
    var tN;
    nN.e = void 0;
    var ON = ((tN = eN(7428)) && tN.__esModule ? tN : {
      default: tN
    }).default;
    nN.e = ON
  },
  7439: (NN, nN) => {
    Object.defineProperty(nN, "__esModule", {
      value: !0
    }), nN.capitalize = function(NN) {
      return NN.charAt(0).toUpperCase() + NN.substr(1)
    }, nN.clamp = function(NN, nN, eN) {
      return Math.min(Math.max(NN, nN), eN)
    }
  },
  7389: (NN, nN, eN) => {
    var tN = eN(7394);

    function ON() {}

    function VN() {}
    VN.resetWarningCache = ON, NN.exports = function() {
      function NN(NN, nN, eN, ON, VN, uN) {
        if (uN !== tN) {
          var KN = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw KN.name = "Invariant Violation", KN
        }
      }

      function nN() {
        return NN
      }
      NN.isRequired = NN;
      var eN = {
        array: NN,
        bigint: NN,
        bool: NN,
        func: NN,
        number: NN,
        object: NN,
        string: NN,
        symbol: NN,
        any: NN,
        arrayOf: nN,
        element: NN,
        elementType: NN,
        instanceOf: nN,
        node: NN,
        objectOf: nN,
        oneOf: nN,
        oneOfType: nN,
        shape: nN,
        exact: nN,
        checkPropTypes: VN,
        resetWarningCache: ON
      };
      return eN.PropTypes = eN, eN
    }
  },
  7385: (NN, nN, eN) => {
    NN.exports = eN(7389)()
  },
  7394: NN => {
    NN.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  7436: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => wN
    });
    var tN = function() {
        if ("undefined" !== typeof Map) return Map;

        function NN(NN, nN) {
          var eN = -1;
          return NN.some((function(NN, tN) {
            return NN[0] === nN && (eN = tN, !0)
          })), eN
        }
        return function() {
          function nN() {
            this.__entries__ = []
          }
          return Object.defineProperty(nN.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), nN.prototype.get = function(nN) {
            var eN = NN(this.__entries__, nN),
              tN = this.__entries__[eN];
            return tN && tN[1]
          }, nN.prototype.set = function(nN, eN) {
            var tN = NN(this.__entries__, nN);
            ~tN ? this.__entries__[tN][1] = eN : this.__entries__.push([nN, eN])
          }, nN.prototype.delete = function(nN) {
            var eN = this.__entries__,
              tN = NN(eN, nN);
            ~tN && eN.splice(tN, 1)
          }, nN.prototype.has = function(nN) {
            return !!~NN(this.__entries__, nN)
          }, nN.prototype.clear = function() {
            this.__entries__.splice(0)
          }, nN.prototype.forEach = function(NN, nN) {
            void 0 === nN && (nN = null);
            for (var eN = 0, tN = this.__entries__; eN < tN.length; eN++) {
              var ON = tN[eN];
              NN.call(nN, ON[1], ON[0])
            }
          }, nN
        }()
      }(),
      ON = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      VN = "undefined" !== typeof eN.g && eN.g.Math === Math ? eN.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      uN = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(VN) : function(NN) {
        return setTimeout((function() {
          return NN(Date.now())
        }), 1e3 / 60)
      };
    var KN = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      HN = "undefined" !== typeof MutationObserver,
      FN = function() {
        function NN() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(NN, nN) {
            var eN = !1,
              tN = !1,
              ON = 0;

            function VN() {
              eN && (eN = !1, NN()), tN && HN()
            }

            function KN() {
              uN(VN)
            }

            function HN() {
              var NN = Date.now();
              if (eN) {
                if (NN - ON < 2) return;
                tN = !0
              } else eN = !0, tN = !1, setTimeout(KN, nN);
              ON = NN
            }
            return HN
          }(this.refresh.bind(this), 20)
        }
        return NN.prototype.addObserver = function(NN) {
          ~this.observers_.indexOf(NN) || this.observers_.push(NN), this.connected_ || this.connect_()
        }, NN.prototype.removeObserver = function(NN) {
          var nN = this.observers_,
            eN = nN.indexOf(NN);
          ~eN && nN.splice(eN, 1), !nN.length && this.connected_ && this.disconnect_()
        }, NN.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, NN.prototype.updateObservers_ = function() {
          var NN = this.observers_.filter((function(NN) {
            return NN.gatherActive(), NN.hasActive()
          }));
          return NN.forEach((function(NN) {
            return NN.broadcastActive()
          })), NN.length > 0
        }, NN.prototype.connect_ = function() {
          ON && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), HN ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, NN.prototype.disconnect_ = function() {
          ON && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, NN.prototype.onTransitionEnd_ = function(NN) {
          var nN = NN.propertyName,
            eN = void 0 === nN ? "" : nN;
          KN.some((function(NN) {
            return !!~eN.indexOf(NN)
          })) && this.refresh()
        }, NN.getInstance = function() {
          return this.instance_ || (this.instance_ = new NN), this.instance_
        }, NN.instance_ = null, NN
      }(),
      fN = function(NN, nN) {
        for (var eN = 0, tN = Object.keys(nN); eN < tN.length; eN++) {
          var ON = tN[eN];
          Object.defineProperty(NN, ON, {
            value: nN[ON],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return NN
      },
      rN = function(NN) {
        return NN && NN.ownerDocument && NN.ownerDocument.defaultView || VN
      },
      dN = RN(0, 0, 0, 0);

    function LN(NN) {
      return parseFloat(NN) || 0
    }

    function BN(NN) {
      for (var nN = [], eN = 1; eN < arguments.length; eN++) nN[eN - 1] = arguments[eN];
      return nN.reduce((function(nN, eN) {
        return nN + LN(NN["border-" + eN + "-width"])
      }), 0)
    }

    function jN(NN) {
      var nN = NN.clientWidth,
        eN = NN.clientHeight;
      if (!nN && !eN) return dN;
      var tN = rN(NN).getComputedStyle(NN),
        ON = function(NN) {
          for (var nN = {}, eN = 0, tN = ["top", "right", "bottom", "left"]; eN < tN.length; eN++) {
            var ON = tN[eN],
              VN = NN["padding-" + ON];
            nN[ON] = LN(VN)
          }
          return nN
        }(tN),
        VN = ON.left + ON.right,
        uN = ON.top + ON.bottom,
        KN = LN(tN.width),
        HN = LN(tN.height);
      if ("border-box" === tN.boxSizing && (Math.round(KN + VN) !== nN && (KN -= BN(tN, "left", "right") + VN), Math.round(HN + uN) !== eN && (HN -= BN(tN, "top", "bottom") + uN)), ! function(NN) {
          return NN === rN(NN).document.documentElement
        }(NN)) {
        var FN = Math.round(KN + VN) - nN,
          fN = Math.round(HN + uN) - eN;
        1 !== Math.abs(FN) && (KN -= FN), 1 !== Math.abs(fN) && (HN -= fN)
      }
      return RN(ON.left, ON.top, KN, HN)
    }
    var TN = "undefined" !== typeof SVGGraphicsElement ? function(NN) {
      return NN instanceof rN(NN).SVGGraphicsElement
    } : function(NN) {
      return NN instanceof rN(NN).SVGElement && "function" === typeof NN.getBBox
    };

    function hN(NN) {
      return ON ? TN(NN) ? function(NN) {
        var nN = NN.getBBox();
        return RN(0, 0, nN.width, nN.height)
      }(NN) : jN(NN) : dN
    }

    function RN(NN, nN, eN, tN) {
      return {
        x: NN,
        y: nN,
        width: eN,
        height: tN
      }
    }
    var XN = function() {
        function NN(NN) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = RN(0, 0, 0, 0), this.target = NN
        }
        return NN.prototype.isActive = function() {
          var NN = hN(this.target);
          return this.contentRect_ = NN, NN.width !== this.broadcastWidth || NN.height !== this.broadcastHeight
        }, NN.prototype.broadcastRect = function() {
          var NN = this.contentRect_;
          return this.broadcastWidth = NN.width, this.broadcastHeight = NN.height, NN
        }, NN
      }(),
      YN = function(NN, nN) {
        var eN = function(NN) {
          var nN = NN.x,
            eN = NN.y,
            tN = NN.width,
            ON = NN.height,
            VN = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            uN = Object.create(VN.prototype);
          return fN(uN, {
            x: nN,
            y: eN,
            width: tN,
            height: ON,
            top: eN,
            right: nN + tN,
            bottom: ON + eN,
            left: nN
          }), uN
        }(nN);
        fN(this, {
          target: NN,
          contentRect: eN
        })
      },
      gN = function() {
        function NN(NN, nN, eN) {
          if (this.activeObservations_ = [], this.observations_ = new tN, "function" !== typeof NN) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = NN, this.controller_ = nN, this.callbackCtx_ = eN
        }
        return NN.prototype.observe = function(NN) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(NN instanceof rN(NN).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var nN = this.observations_;
            nN.has(NN) || (nN.set(NN, new XN(NN)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, NN.prototype.unobserve = function(NN) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(NN instanceof rN(NN).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var nN = this.observations_;
            nN.has(NN) && (nN.delete(NN), nN.size || this.controller_.removeObserver(this))
          }
        }, NN.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, NN.prototype.gatherActive = function() {
          var NN = this;
          this.clearActive(), this.observations_.forEach((function(nN) {
            nN.isActive() && NN.activeObservations_.push(nN)
          }))
        }, NN.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var NN = this.callbackCtx_,
              nN = this.activeObservations_.map((function(NN) {
                return new YN(NN.target, NN.broadcastRect())
              }));
            this.callback_.call(NN, nN, NN), this.clearActive()
          }
        }, NN.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, NN.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, NN
      }(),
      JN = "undefined" !== typeof WeakMap ? new WeakMap : new tN,
      iN = function NN(nN) {
        if (!(this instanceof NN)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var eN = FN.getInstance(),
          tN = new gN(nN, eN, this);
        JN.set(this, tN)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(NN) {
      iN.prototype[NN] = function() {
        var nN;
        return (nN = JN.get(this))[NN].apply(nN, arguments)
      }
    }));
    const wN = "undefined" !== typeof VN.ResizeObserver ? VN.ResizeObserver : iN
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);