export const id = 129;
export const ids = [129];
export const modules = {
  6016: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      return eJ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(JJ) {
        return typeof JJ
      } : function(JJ) {
        return JJ && "function" == typeof Symbol && JJ.constructor === Symbol && JJ !== Symbol.prototype ? "symbol" : typeof JJ
      }, eJ(JJ)
    }
    Object.defineProperty(ZJ, "__esModule", {
      value: !0
    }), ZJ.default = void 0;
    var sJ = hJ(cJ(1116)),
      nJ = function(JJ, ZJ) {
        if (!ZJ && JJ && JJ.__esModule) return JJ;
        if (null === JJ || "object" !== eJ(JJ) && "function" !== typeof JJ) return {
          default: JJ
        };
        var cJ = iJ(ZJ);
        if (cJ && cJ.has(JJ)) return cJ.get(JJ);
        var sJ = {},
          nJ = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var WJ in JJ)
          if ("default" !== WJ && Object.prototype.hasOwnProperty.call(JJ, WJ)) {
            var PJ = nJ ? Object.getOwnPropertyDescriptor(JJ, WJ) : null;
            PJ && (PJ.get || PJ.set) ? Object.defineProperty(sJ, WJ, PJ) : sJ[WJ] = JJ[WJ]
          } sJ.default = JJ, cJ && cJ.set(JJ, sJ);
        return sJ
      }(cJ(45)),
      WJ = hJ(cJ(5974)),
      PJ = hJ(cJ(6018)),
      xJ = cJ(6026),
      FJ = cJ(1317);

    function iJ(JJ) {
      if ("function" !== typeof WeakMap) return null;
      var ZJ = new WeakMap,
        cJ = new WeakMap;
      return (iJ = function(JJ) {
        return JJ ? cJ : ZJ
      })(JJ)
    }

    function hJ(JJ) {
      return JJ && JJ.__esModule ? JJ : {
        default: JJ
      }
    }

    function SJ(JJ, ZJ) {
      var cJ = "undefined" !== typeof Symbol && JJ[Symbol.iterator] || JJ["@@iterator"];
      if (!cJ) {
        if (Array.isArray(JJ) || (cJ = function(JJ, ZJ) {
            if (!JJ) return;
            if ("string" === typeof JJ) return RJ(JJ, ZJ);
            var cJ = Object.prototype.toString.call(JJ).slice(8, -1);
            "Object" === cJ && JJ.constructor && (cJ = JJ.constructor.name);
            if ("Map" === cJ || "Set" === cJ) return Array.from(JJ);
            if ("Arguments" === cJ || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(cJ)) return RJ(JJ, ZJ)
          }(JJ)) || ZJ && JJ && "number" === typeof JJ.length) {
          cJ && (JJ = cJ);
          var eJ = 0,
            sJ = function() {};
          return {
            s: sJ,
            n: function() {
              return eJ >= JJ.length ? {
                done: !0
              } : {
                done: !1,
                value: JJ[eJ++]
              }
            },
            e: function(JJ) {
              throw JJ
            },
            f: sJ
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var nJ, WJ = !0,
        PJ = !1;
      return {
        s: function() {
          cJ = cJ.call(JJ)
        },
        n: function() {
          var JJ = cJ.next();
          return WJ = JJ.done, JJ
        },
        e: function(JJ) {
          PJ = !0, nJ = JJ
        },
        f: function() {
          try {
            WJ || null == cJ.return || cJ.return()
          } finally {
            if (PJ) throw nJ
          }
        }
      }
    }

    function RJ(JJ, ZJ) {
      (null == ZJ || ZJ > JJ.length) && (ZJ = JJ.length);
      for (var cJ = 0, eJ = new Array(ZJ); cJ < ZJ; cJ++) eJ[cJ] = JJ[cJ];
      return eJ
    }

    function CJ(JJ, ZJ) {
      for (var cJ = 0; cJ < ZJ.length; cJ++) {
        var eJ = ZJ[cJ];
        eJ.enumerable = eJ.enumerable || !1, eJ.configurable = !0, "value" in eJ && (eJ.writable = !0), Object.defineProperty(JJ, eJ.key, eJ)
      }
    }

    function tJ(JJ, ZJ) {
      return tJ = Object.setPrototypeOf || function(JJ, ZJ) {
        return JJ.__proto__ = ZJ, JJ
      }, tJ(JJ, ZJ)
    }

    function gJ(JJ) {
      var ZJ = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (JJ) {
          return !1
        }
      }();
      return function() {
        var cJ, sJ = qJ(JJ);
        if (ZJ) {
          var nJ = qJ(this).constructor;
          cJ = Reflect.construct(sJ, arguments, nJ)
        } else cJ = sJ.apply(this, arguments);
        return function(JJ, ZJ) {
          if (ZJ && ("object" === eJ(ZJ) || "function" === typeof ZJ)) return ZJ;
          if (void 0 !== ZJ) throw new TypeError("Derived constructors may only return object or undefined");
          return pJ(JJ)
        }(this, cJ)
      }
    }

    function pJ(JJ) {
      if (void 0 === JJ) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return JJ
    }

    function qJ(JJ) {
      return qJ = Object.setPrototypeOf ? Object.getPrototypeOf : function(JJ) {
        return JJ.__proto__ || Object.getPrototypeOf(JJ)
      }, qJ(JJ)
    }

    function jJ(JJ, ZJ, cJ) {
      return ZJ in JJ ? Object.defineProperty(JJ, ZJ, {
        value: cJ,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : JJ[ZJ] = cJ, JJ
    }
    var IJ = {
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
      wJ = function(JJ) {
        ! function(JJ, ZJ) {
          if ("function" !== typeof ZJ && null !== ZJ) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(JJ, "prototype", {
            value: Object.create(ZJ && ZJ.prototype, {
              constructor: {
                value: JJ,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), ZJ && tJ(JJ, ZJ)
        }(WJ, JJ);
        var ZJ, cJ, eJ, nJ = gJ(WJ);

        function WJ(JJ, ZJ) {
          var cJ;
          return function(JJ, ZJ) {
            if (!(JJ instanceof ZJ)) throw new TypeError("Cannot call a class as a function")
          }(this, WJ), jJ(pJ(cJ = nJ.call(this, JJ, ZJ)), "handleFormat", (function(JJ) {
            var ZJ = cJ.props.format;
            return ZJ ? ZJ(JJ) : JJ
          })), jJ(pJ(cJ), "handleUpdate", (function() {
            if (cJ.slider) {
              var JJ = cJ.props.orientation,
                ZJ = (0, xJ.capitalize)(IJ.orientation[JJ].dimension),
                eJ = cJ.slider["offset".concat(ZJ)],
                sJ = cJ.handle["offset".concat(ZJ)];
              cJ.setState({
                limit: eJ - sJ,
                grab: sJ / 2
              })
            }
          })), jJ(pJ(cJ), "handleStart", (function(JJ) {
            var ZJ = cJ.props.onChangeStart;
            document.addEventListener("mousemove", cJ.handleDrag), document.addEventListener("mouseup", cJ.handleEnd), cJ.setState({
              active: !0
            }, (function() {
              ZJ && ZJ(JJ)
            }))
          })), jJ(pJ(cJ), "handleDrag", (function(JJ) {
            JJ.stopPropagation();
            var ZJ = cJ.props.onChange,
              eJ = JJ.target,
              sJ = eJ.className,
              nJ = eJ.classList,
              WJ = eJ.dataset;
            if (ZJ && "rangeslider__labels" !== sJ) {
              var PJ = cJ.position(JJ);
              nJ && nJ.contains("rangeslider__label-item") && WJ.value && (PJ = parseFloat(WJ.value)), ZJ && ZJ(PJ, JJ)
            }
          })), jJ(pJ(cJ), "handleEnd", (function(JJ) {
            var ZJ = cJ.props.onChangeComplete;
            cJ.setState({
              active: !1
            }, (function() {
              ZJ && ZJ(JJ)
            })), document.removeEventListener("mousemove", cJ.handleDrag), document.removeEventListener("mouseup", cJ.handleEnd)
          })), jJ(pJ(cJ), "handleKeyDown", (function(JJ) {
            JJ.preventDefault();
            var ZJ, eJ = JJ.keyCode,
              sJ = cJ.props,
              nJ = sJ.value,
              WJ = sJ.min,
              PJ = sJ.max,
              xJ = sJ.step,
              FJ = sJ.onChange;
            switch (eJ) {
              case 38:
              case 39:
                ZJ = nJ + xJ > PJ ? PJ : nJ + xJ, FJ && FJ(ZJ, JJ);
                break;
              case 37:
              case 40:
                ZJ = nJ - xJ < WJ ? WJ : nJ - xJ, FJ && FJ(ZJ, JJ)
            }
          })), jJ(pJ(cJ), "getPositionFromValue", (function(JJ) {
            var ZJ = cJ.state.limit,
              eJ = cJ.props,
              sJ = eJ.min,
              nJ = (JJ - sJ) / (eJ.max - sJ);
            return Math.round(nJ * ZJ)
          })), jJ(pJ(cJ), "getValueFromPosition", (function(JJ) {
            var ZJ = cJ.state.limit,
              eJ = cJ.props,
              sJ = eJ.orientation,
              nJ = eJ.min,
              WJ = eJ.max,
              PJ = eJ.step,
              FJ = (0, xJ.clamp)(JJ, 0, ZJ) / (ZJ || 1),
              iJ = PJ * Math.round(FJ * (WJ - nJ) / PJ),
              hJ = "horizontal" === sJ ? iJ + nJ : WJ - iJ;
            return (0, xJ.clamp)(hJ, nJ, WJ)
          })), jJ(pJ(cJ), "position", (function(JJ) {
            var ZJ = cJ.state.grab,
              eJ = cJ.props,
              sJ = eJ.orientation,
              nJ = eJ.reverse,
              WJ = cJ.slider,
              PJ = IJ.orientation[sJ].coordinate,
              FJ = nJ ? IJ.orientation[sJ].reverseDirection : IJ.orientation[sJ].direction,
              iJ = "client".concat((0, xJ.capitalize)(PJ)),
              hJ = JJ.touches ? JJ.touches[0][iJ] : JJ[iJ],
              SJ = WJ.getBoundingClientRect()[FJ],
              RJ = nJ ? SJ - hJ - ZJ : hJ - SJ - ZJ;
            return cJ.getValueFromPosition(RJ)
          })), jJ(pJ(cJ), "coordinates", (function(JJ) {
            var ZJ = cJ.state,
              eJ = ZJ.limit,
              sJ = ZJ.grab,
              nJ = cJ.props.orientation,
              WJ = cJ.getValueFromPosition(JJ),
              PJ = cJ.getPositionFromValue(WJ),
              xJ = "horizontal" === nJ ? PJ + sJ : PJ;
            return {
              fill: "horizontal" === nJ ? xJ : eJ - xJ,
              handle: xJ,
              label: xJ
            }
          })), jJ(pJ(cJ), "renderLabels", (function(JJ) {
            return (0, FJ.jsx)("ul", {
              ref: function(JJ) {
                cJ.labels = JJ
              },
              className: (0, sJ.default)("rangeslider__labels"),
              children: JJ
            })
          })), cJ.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, cJ
        }
        return ZJ = WJ, (cJ = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new PJ.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var JJ = this,
              ZJ = this.props,
              cJ = ZJ.value,
              eJ = ZJ.orientation,
              nJ = ZJ.className,
              WJ = ZJ.tooltip,
              PJ = ZJ.reverse,
              xJ = ZJ.labels,
              iJ = ZJ.min,
              hJ = ZJ.max,
              RJ = ZJ.handleLabel,
              CJ = this.state.active,
              tJ = IJ.orientation[eJ].dimension,
              gJ = PJ ? IJ.orientation[eJ].reverseDirection : IJ.orientation[eJ].direction,
              pJ = this.getPositionFromValue(cJ),
              qJ = this.coordinates(pJ),
              wJ = jJ({}, tJ, "".concat(qJ.fill, "px")),
              LJ = jJ({}, gJ, "".concat(qJ.handle, "px")),
              AJ = WJ && CJ,
              bJ = [],
              EJ = Object.keys(xJ);
            if (EJ.length > 0) {
              var HJ, aJ = SJ(EJ = EJ.sort((function(JJ, ZJ) {
                return PJ ? JJ - ZJ : ZJ - JJ
              })));
              try {
                for (aJ.s(); !(HJ = aJ.n()).done;) {
                  var vJ = HJ.value,
                    zJ = this.getPositionFromValue(vJ),
                    QJ = this.coordinates(zJ),
                    VJ = jJ({}, gJ, "".concat(QJ.label, "px"));
                  bJ.push((0, FJ.jsx)("li", {
                    className: (0, sJ.default)("rangeslider__label-item"),
                    "data-value": vJ,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: VJ,
                    children: this.props.labels[vJ]
                  }, vJ))
                }
              } catch (GJ) {
                aJ.e(GJ)
              } finally {
                aJ.f()
              }
            }
            return (0, FJ.jsxs)("div", {
              ref: function(ZJ) {
                JJ.slider = ZJ
              },
              className: (0, sJ.default)("rangeslider", "rangeslider-".concat(eJ), {
                "rangeslider-reverse": PJ
              }, nJ),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": iJ,
              "aria-valuemax": hJ,
              "aria-valuenow": cJ,
              "aria-orientation": eJ,
              children: [(0, FJ.jsx)("div", {
                className: "rangeslider__fill",
                style: wJ
              }), (0, FJ.jsxs)("div", {
                ref: function(ZJ) {
                  JJ.handle = ZJ
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: LJ,
                tabIndex: 0,
                children: [AJ && (0, FJ.jsx)("div", {
                  ref: function(ZJ) {
                    JJ.tooltip = ZJ
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, FJ.jsx)("span", {
                    children: this.handleFormat(cJ)
                  })
                }), (0, FJ.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: RJ
                })]
              }), xJ && this.renderLabels(bJ)]
            })
          }
        }]) && CJ(ZJ.prototype, cJ), eJ && CJ(ZJ, eJ), Object.defineProperty(ZJ, "prototype", {
          writable: !1
        }), WJ
      }(nJ.Component);
    jJ(wJ, "propTypes", {
      min: WJ.default.number,
      max: WJ.default.number,
      step: WJ.default.number,
      value: WJ.default.number,
      orientation: WJ.default.string,
      tooltip: WJ.default.bool,
      reverse: WJ.default.bool,
      labels: WJ.default.object,
      handleLabel: WJ.default.string,
      format: WJ.default.func,
      onChangeStart: WJ.default.func,
      onChange: WJ.default.func,
      onChangeComplete: WJ.default.func
    }), jJ(wJ, "defaultProps", {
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
    var LJ = wJ;
    ZJ.default = LJ
  },
  6012: (JJ, ZJ, cJ) => {
    var eJ;
    ZJ.b = void 0;
    var sJ = ((eJ = cJ(6016)) && eJ.__esModule ? eJ : {
      default: eJ
    }).default;
    ZJ.b = sJ
  },
  6026: (JJ, ZJ) => {
    Object.defineProperty(ZJ, "__esModule", {
      value: !0
    }), ZJ.capitalize = function(JJ) {
      return JJ.charAt(0).toUpperCase() + JJ.substr(1)
    }, ZJ.clamp = function(JJ, ZJ, cJ) {
      return Math.min(Math.max(JJ, ZJ), cJ)
    }
  },
  5976: (JJ, ZJ, cJ) => {
    var eJ = cJ(5980);

    function sJ() {}

    function nJ() {}
    nJ.resetWarningCache = sJ, JJ.exports = function() {
      function JJ(JJ, ZJ, cJ, sJ, nJ, WJ) {
        if (WJ !== eJ) {
          var PJ = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw PJ.name = "Invariant Violation", PJ
        }
      }

      function ZJ() {
        return JJ
      }
      JJ.isRequired = JJ;
      var cJ = {
        array: JJ,
        bigint: JJ,
        bool: JJ,
        func: JJ,
        number: JJ,
        object: JJ,
        string: JJ,
        symbol: JJ,
        any: JJ,
        arrayOf: ZJ,
        element: JJ,
        elementType: JJ,
        instanceOf: ZJ,
        node: JJ,
        objectOf: ZJ,
        oneOf: ZJ,
        oneOfType: ZJ,
        shape: ZJ,
        exact: ZJ,
        checkPropTypes: nJ,
        resetWarningCache: sJ
      };
      return cJ.PropTypes = cJ, cJ
    }
  },
  5974: (JJ, ZJ, cJ) => {
    JJ.exports = cJ(5976)()
  },
  5980: JJ => {
    JJ.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  6018: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => bJ
    });
    var eJ = function() {
        if ("undefined" !== typeof Map) return Map;

        function JJ(JJ, ZJ) {
          var cJ = -1;
          return JJ.some((function(JJ, eJ) {
            return JJ[0] === ZJ && (cJ = eJ, !0)
          })), cJ
        }
        return function() {
          function ZJ() {
            this.__entries__ = []
          }
          return Object.defineProperty(ZJ.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), ZJ.prototype.get = function(ZJ) {
            var cJ = JJ(this.__entries__, ZJ),
              eJ = this.__entries__[cJ];
            return eJ && eJ[1]
          }, ZJ.prototype.set = function(ZJ, cJ) {
            var eJ = JJ(this.__entries__, ZJ);
            ~eJ ? this.__entries__[eJ][1] = cJ : this.__entries__.push([ZJ, cJ])
          }, ZJ.prototype.delete = function(ZJ) {
            var cJ = this.__entries__,
              eJ = JJ(cJ, ZJ);
            ~eJ && cJ.splice(eJ, 1)
          }, ZJ.prototype.has = function(ZJ) {
            return !!~JJ(this.__entries__, ZJ)
          }, ZJ.prototype.clear = function() {
            this.__entries__.splice(0)
          }, ZJ.prototype.forEach = function(JJ, ZJ) {
            void 0 === ZJ && (ZJ = null);
            for (var cJ = 0, eJ = this.__entries__; cJ < eJ.length; cJ++) {
              var sJ = eJ[cJ];
              JJ.call(ZJ, sJ[1], sJ[0])
            }
          }, ZJ
        }()
      }(),
      sJ = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      nJ = "undefined" !== typeof cJ.g && cJ.g.Math === Math ? cJ.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      WJ = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(nJ) : function(JJ) {
        return setTimeout((function() {
          return JJ(Date.now())
        }), 1e3 / 60)
      };
    var PJ = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      xJ = "undefined" !== typeof MutationObserver,
      FJ = function() {
        function JJ() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(JJ, ZJ) {
            var cJ = !1,
              eJ = !1,
              sJ = 0;

            function nJ() {
              cJ && (cJ = !1, JJ()), eJ && xJ()
            }

            function PJ() {
              WJ(nJ)
            }

            function xJ() {
              var JJ = Date.now();
              if (cJ) {
                if (JJ - sJ < 2) return;
                eJ = !0
              } else cJ = !0, eJ = !1, setTimeout(PJ, ZJ);
              sJ = JJ
            }
            return xJ
          }(this.refresh.bind(this), 20)
        }
        return JJ.prototype.addObserver = function(JJ) {
          ~this.observers_.indexOf(JJ) || this.observers_.push(JJ), this.connected_ || this.connect_()
        }, JJ.prototype.removeObserver = function(JJ) {
          var ZJ = this.observers_,
            cJ = ZJ.indexOf(JJ);
          ~cJ && ZJ.splice(cJ, 1), !ZJ.length && this.connected_ && this.disconnect_()
        }, JJ.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, JJ.prototype.updateObservers_ = function() {
          var JJ = this.observers_.filter((function(JJ) {
            return JJ.gatherActive(), JJ.hasActive()
          }));
          return JJ.forEach((function(JJ) {
            return JJ.broadcastActive()
          })), JJ.length > 0
        }, JJ.prototype.connect_ = function() {
          sJ && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), xJ ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, JJ.prototype.disconnect_ = function() {
          sJ && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, JJ.prototype.onTransitionEnd_ = function(JJ) {
          var ZJ = JJ.propertyName,
            cJ = void 0 === ZJ ? "" : ZJ;
          PJ.some((function(JJ) {
            return !!~cJ.indexOf(JJ)
          })) && this.refresh()
        }, JJ.getInstance = function() {
          return this.instance_ || (this.instance_ = new JJ), this.instance_
        }, JJ.instance_ = null, JJ
      }(),
      iJ = function(JJ, ZJ) {
        for (var cJ = 0, eJ = Object.keys(ZJ); cJ < eJ.length; cJ++) {
          var sJ = eJ[cJ];
          Object.defineProperty(JJ, sJ, {
            value: ZJ[sJ],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return JJ
      },
      hJ = function(JJ) {
        return JJ && JJ.ownerDocument && JJ.ownerDocument.defaultView || nJ
      },
      SJ = qJ(0, 0, 0, 0);

    function RJ(JJ) {
      return parseFloat(JJ) || 0
    }

    function CJ(JJ) {
      for (var ZJ = [], cJ = 1; cJ < arguments.length; cJ++) ZJ[cJ - 1] = arguments[cJ];
      return ZJ.reduce((function(ZJ, cJ) {
        return ZJ + RJ(JJ["border-" + cJ + "-width"])
      }), 0)
    }

    function tJ(JJ) {
      var ZJ = JJ.clientWidth,
        cJ = JJ.clientHeight;
      if (!ZJ && !cJ) return SJ;
      var eJ = hJ(JJ).getComputedStyle(JJ),
        sJ = function(JJ) {
          for (var ZJ = {}, cJ = 0, eJ = ["top", "right", "bottom", "left"]; cJ < eJ.length; cJ++) {
            var sJ = eJ[cJ],
              nJ = JJ["padding-" + sJ];
            ZJ[sJ] = RJ(nJ)
          }
          return ZJ
        }(eJ),
        nJ = sJ.left + sJ.right,
        WJ = sJ.top + sJ.bottom,
        PJ = RJ(eJ.width),
        xJ = RJ(eJ.height);
      if ("border-box" === eJ.boxSizing && (Math.round(PJ + nJ) !== ZJ && (PJ -= CJ(eJ, "left", "right") + nJ), Math.round(xJ + WJ) !== cJ && (xJ -= CJ(eJ, "top", "bottom") + WJ)), ! function(JJ) {
          return JJ === hJ(JJ).document.documentElement
        }(JJ)) {
        var FJ = Math.round(PJ + nJ) - ZJ,
          iJ = Math.round(xJ + WJ) - cJ;
        1 !== Math.abs(FJ) && (PJ -= FJ), 1 !== Math.abs(iJ) && (xJ -= iJ)
      }
      return qJ(sJ.left, sJ.top, PJ, xJ)
    }
    var gJ = "undefined" !== typeof SVGGraphicsElement ? function(JJ) {
      return JJ instanceof hJ(JJ).SVGGraphicsElement
    } : function(JJ) {
      return JJ instanceof hJ(JJ).SVGElement && "function" === typeof JJ.getBBox
    };

    function pJ(JJ) {
      return sJ ? gJ(JJ) ? function(JJ) {
        var ZJ = JJ.getBBox();
        return qJ(0, 0, ZJ.width, ZJ.height)
      }(JJ) : tJ(JJ) : SJ
    }

    function qJ(JJ, ZJ, cJ, eJ) {
      return {
        x: JJ,
        y: ZJ,
        width: cJ,
        height: eJ
      }
    }
    var jJ = function() {
        function JJ(JJ) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = qJ(0, 0, 0, 0), this.target = JJ
        }
        return JJ.prototype.isActive = function() {
          var JJ = pJ(this.target);
          return this.contentRect_ = JJ, JJ.width !== this.broadcastWidth || JJ.height !== this.broadcastHeight
        }, JJ.prototype.broadcastRect = function() {
          var JJ = this.contentRect_;
          return this.broadcastWidth = JJ.width, this.broadcastHeight = JJ.height, JJ
        }, JJ
      }(),
      IJ = function(JJ, ZJ) {
        var cJ = function(JJ) {
          var ZJ = JJ.x,
            cJ = JJ.y,
            eJ = JJ.width,
            sJ = JJ.height,
            nJ = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            WJ = Object.create(nJ.prototype);
          return iJ(WJ, {
            x: ZJ,
            y: cJ,
            width: eJ,
            height: sJ,
            top: cJ,
            right: ZJ + eJ,
            bottom: sJ + cJ,
            left: ZJ
          }), WJ
        }(ZJ);
        iJ(this, {
          target: JJ,
          contentRect: cJ
        })
      },
      wJ = function() {
        function JJ(JJ, ZJ, cJ) {
          if (this.activeObservations_ = [], this.observations_ = new eJ, "function" !== typeof JJ) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = JJ, this.controller_ = ZJ, this.callbackCtx_ = cJ
        }
        return JJ.prototype.observe = function(JJ) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(JJ instanceof hJ(JJ).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var ZJ = this.observations_;
            ZJ.has(JJ) || (ZJ.set(JJ, new jJ(JJ)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, JJ.prototype.unobserve = function(JJ) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(JJ instanceof hJ(JJ).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var ZJ = this.observations_;
            ZJ.has(JJ) && (ZJ.delete(JJ), ZJ.size || this.controller_.removeObserver(this))
          }
        }, JJ.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, JJ.prototype.gatherActive = function() {
          var JJ = this;
          this.clearActive(), this.observations_.forEach((function(ZJ) {
            ZJ.isActive() && JJ.activeObservations_.push(ZJ)
          }))
        }, JJ.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var JJ = this.callbackCtx_,
              ZJ = this.activeObservations_.map((function(JJ) {
                return new IJ(JJ.target, JJ.broadcastRect())
              }));
            this.callback_.call(JJ, ZJ, JJ), this.clearActive()
          }
        }, JJ.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, JJ.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, JJ
      }(),
      LJ = "undefined" !== typeof WeakMap ? new WeakMap : new eJ,
      AJ = function JJ(ZJ) {
        if (!(this instanceof JJ)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var cJ = FJ.getInstance(),
          eJ = new wJ(ZJ, cJ, this);
        LJ.set(this, eJ)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(JJ) {
      AJ.prototype[JJ] = function() {
        var ZJ;
        return (ZJ = LJ.get(this))[JJ].apply(ZJ, arguments)
      }
    }));
    const bJ = "undefined" !== typeof nJ.ResizeObserver ? nJ.ResizeObserver : AJ
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);