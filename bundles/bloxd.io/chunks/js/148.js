export const id = 148;
export const ids = [148];
export const modules = {
  9503: (YY, QY, bY) => {
    function lY(YY) {
      return lY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, lY(YY)
    }
    Object.defineProperty(QY, "__esModule", {
      value: !0
    }), QY.default = void 0;
    var HY = ZY(bY(1391)),
      vY = function(YY, QY) {
        if (!QY && YY && YY.__esModule) return YY;
        if (null === YY || "object" !== lY(YY) && "function" !== typeof YY) return {
          default: YY
        };
        var bY = pY(QY);
        if (bY && bY.has(YY)) return bY.get(YY);
        var HY = {},
          vY = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var qY in YY)
          if ("default" !== qY && Object.prototype.hasOwnProperty.call(YY, qY)) {
            var BY = vY ? Object.getOwnPropertyDescriptor(YY, qY) : null;
            BY && (BY.get || BY.set) ? Object.defineProperty(HY, qY, BY) : HY[qY] = YY[qY]
          } HY.default = YY, bY && bY.set(YY, HY);
        return HY
      }(bY(64)),
      qY = ZY(bY(7636)),
      BY = ZY(bY(9511)),
      VY = bY(9514),
      yY = bY(1418);

    function pY(YY) {
      if ("function" !== typeof WeakMap) return null;
      var QY = new WeakMap,
        bY = new WeakMap;
      return (pY = function(YY) {
        return YY ? bY : QY
      })(YY)
    }

    function ZY(YY) {
      return YY && YY.__esModule ? YY : {
        default: YY
      }
    }

    function fY(YY, QY) {
      var bY = "undefined" !== typeof Symbol && YY[Symbol.iterator] || YY["@@iterator"];
      if (!bY) {
        if (Array.isArray(YY) || (bY = function(YY, QY) {
            if (!YY) return;
            if ("string" === typeof YY) return CY(YY, QY);
            var bY = Object.prototype.toString.call(YY).slice(8, -1);
            "Object" === bY && YY.constructor && (bY = YY.constructor.name);
            if ("Map" === bY || "Set" === bY) return Array.from(YY);
            if ("Arguments" === bY || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(bY)) return CY(YY, QY)
          }(YY)) || QY && YY && "number" === typeof YY.length) {
          bY && (YY = bY);
          var lY = 0,
            HY = function() {};
          return {
            s: HY,
            n: function() {
              return lY >= YY.length ? {
                done: !0
              } : {
                done: !1,
                value: YY[lY++]
              }
            },
            e: function(YY) {
              throw YY
            },
            f: HY
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var vY, qY = !0,
        BY = !1;
      return {
        s: function() {
          bY = bY.call(YY)
        },
        n: function() {
          var YY = bY.next();
          return qY = YY.done, YY
        },
        e: function(YY) {
          BY = !0, vY = YY
        },
        f: function() {
          try {
            qY || null == bY.return || bY.return()
          } finally {
            if (BY) throw vY
          }
        }
      }
    }

    function CY(YY, QY) {
      (null == QY || QY > YY.length) && (QY = YY.length);
      for (var bY = 0, lY = new Array(QY); bY < QY; bY++) lY[bY] = YY[bY];
      return lY
    }

    function oY(YY, QY) {
      for (var bY = 0; bY < QY.length; bY++) {
        var lY = QY[bY];
        lY.enumerable = lY.enumerable || !1, lY.configurable = !0, "value" in lY && (lY.writable = !0), Object.defineProperty(YY, lY.key, lY)
      }
    }

    function FY(YY, QY) {
      return FY = Object.setPrototypeOf || function(YY, QY) {
        return YY.__proto__ = QY, YY
      }, FY(YY, QY)
    }

    function xY(YY) {
      var QY = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (YY) {
          return !1
        }
      }();
      return function() {
        var bY, HY = eY(YY);
        if (QY) {
          var vY = eY(this).constructor;
          bY = Reflect.construct(HY, arguments, vY)
        } else bY = HY.apply(this, arguments);
        return function(YY, QY) {
          if (QY && ("object" === lY(QY) || "function" === typeof QY)) return QY;
          if (void 0 !== QY) throw new TypeError("Derived constructors may only return object or undefined");
          return KY(YY)
        }(this, bY)
      }
    }

    function KY(YY) {
      if (void 0 === YY) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return YY
    }

    function eY(YY) {
      return eY = Object.setPrototypeOf ? Object.getPrototypeOf : function(YY) {
        return YY.__proto__ || Object.getPrototypeOf(YY)
      }, eY(YY)
    }

    function DY(YY, QY, bY) {
      return QY in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }
    var GY = {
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
      AY = function(YY) {
        ! function(YY, QY) {
          if ("function" !== typeof QY && null !== QY) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(YY, "prototype", {
            value: Object.create(QY && QY.prototype, {
              constructor: {
                value: YY,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), QY && FY(YY, QY)
        }(qY, YY);
        var QY, bY, lY, vY = xY(qY);

        function qY(YY, QY) {
          var bY;
          return function(YY, QY) {
            if (!(YY instanceof QY)) throw new TypeError("Cannot call a class as a function")
          }(this, qY), DY(KY(bY = vY.call(this, YY, QY)), "handleFormat", (function(YY) {
            var QY = bY.props.format;
            return QY ? QY(YY) : YY
          })), DY(KY(bY), "handleUpdate", (function() {
            if (bY.slider) {
              var YY = bY.props.orientation,
                QY = (0, VY.capitalize)(GY.orientation[YY].dimension),
                lY = bY.slider["offset".concat(QY)],
                HY = bY.handle["offset".concat(QY)];
              bY.setState({
                limit: lY - HY,
                grab: HY / 2
              })
            }
          })), DY(KY(bY), "handleStart", (function(YY) {
            var QY = bY.props.onChangeStart;
            document.addEventListener("mousemove", bY.handleDrag), document.addEventListener("mouseup", bY.handleEnd), bY.setState({
              active: !0
            }, (function() {
              QY && QY(YY)
            }))
          })), DY(KY(bY), "handleDrag", (function(YY) {
            YY.stopPropagation();
            var QY = bY.props.onChange,
              lY = YY.target,
              HY = lY.className,
              vY = lY.classList,
              qY = lY.dataset;
            if (QY && "rangeslider__labels" !== HY) {
              var BY = bY.position(YY);
              vY && vY.contains("rangeslider__label-item") && qY.value && (BY = parseFloat(qY.value)), QY && QY(BY, YY)
            }
          })), DY(KY(bY), "handleEnd", (function(YY) {
            var QY = bY.props.onChangeComplete;
            bY.setState({
              active: !1
            }, (function() {
              QY && QY(YY)
            })), document.removeEventListener("mousemove", bY.handleDrag), document.removeEventListener("mouseup", bY.handleEnd)
          })), DY(KY(bY), "handleKeyDown", (function(YY) {
            YY.preventDefault();
            var QY, lY = YY.keyCode,
              HY = bY.props,
              vY = HY.value,
              qY = HY.min,
              BY = HY.max,
              VY = HY.step,
              yY = HY.onChange;
            switch (lY) {
              case 38:
              case 39:
                QY = vY + VY > BY ? BY : vY + VY, yY && yY(QY, YY);
                break;
              case 37:
              case 40:
                QY = vY - VY < qY ? qY : vY - VY, yY && yY(QY, YY)
            }
          })), DY(KY(bY), "getPositionFromValue", (function(YY) {
            var QY = bY.state.limit,
              lY = bY.props,
              HY = lY.min,
              vY = (YY - HY) / (lY.max - HY);
            return Math.round(vY * QY)
          })), DY(KY(bY), "getValueFromPosition", (function(YY) {
            var QY = bY.state.limit,
              lY = bY.props,
              HY = lY.orientation,
              vY = lY.min,
              qY = lY.max,
              BY = lY.step,
              yY = (0, VY.clamp)(YY, 0, QY) / (QY || 1),
              pY = BY * Math.round(yY * (qY - vY) / BY),
              ZY = "horizontal" === HY ? pY + vY : qY - pY;
            return (0, VY.clamp)(ZY, vY, qY)
          })), DY(KY(bY), "position", (function(YY) {
            var QY = bY.state.grab,
              lY = bY.props,
              HY = lY.orientation,
              vY = lY.reverse,
              qY = bY.slider,
              BY = GY.orientation[HY].coordinate,
              yY = vY ? GY.orientation[HY].reverseDirection : GY.orientation[HY].direction,
              pY = "client".concat((0, VY.capitalize)(BY)),
              ZY = YY.touches ? YY.touches[0][pY] : YY[pY],
              fY = qY.getBoundingClientRect()[yY],
              CY = vY ? fY - ZY - QY : ZY - fY - QY;
            return bY.getValueFromPosition(CY)
          })), DY(KY(bY), "coordinates", (function(YY) {
            var QY = bY.state,
              lY = QY.limit,
              HY = QY.grab,
              vY = bY.props.orientation,
              qY = bY.getValueFromPosition(YY),
              BY = bY.getPositionFromValue(qY),
              VY = "horizontal" === vY ? BY + HY : BY;
            return {
              fill: "horizontal" === vY ? VY : lY - VY,
              handle: VY,
              label: VY
            }
          })), DY(KY(bY), "renderLabels", (function(YY) {
            return (0, yY.jsx)("ul", {
              ref: function(YY) {
                bY.labels = YY
              },
              className: (0, HY.default)("rangeslider__labels"),
              children: YY
            })
          })), bY.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, bY
        }
        return QY = qY, (bY = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new BY.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var YY = this,
              QY = this.props,
              bY = QY.value,
              lY = QY.orientation,
              vY = QY.className,
              qY = QY.tooltip,
              BY = QY.reverse,
              VY = QY.labels,
              pY = QY.min,
              ZY = QY.max,
              CY = QY.handleLabel,
              oY = this.state.active,
              FY = GY.orientation[lY].dimension,
              xY = BY ? GY.orientation[lY].reverseDirection : GY.orientation[lY].direction,
              KY = this.getPositionFromValue(bY),
              eY = this.coordinates(KY),
              AY = DY({}, FY, "".concat(eY.fill, "px")),
              LY = DY({}, xY, "".concat(eY.handle, "px")),
              mY = qY && oY,
              PY = [],
              rY = Object.keys(VY);
            if (rY.length > 0) {
              var jY, cY = fY(rY = rY.sort((function(YY, QY) {
                return BY ? YY - QY : QY - YY
              })));
              try {
                for (cY.s(); !(jY = cY.n()).done;) {
                  var hY = jY.value,
                    wY = this.getPositionFromValue(hY),
                    dY = this.coordinates(wY),
                    gY = DY({}, xY, "".concat(dY.label, "px"));
                  PY.push((0, yY.jsx)("li", {
                    className: (0, HY.default)("rangeslider__label-item"),
                    "data-value": hY,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: gY,
                    children: this.props.labels[hY]
                  }, hY))
                }
              } catch (zY) {
                cY.e(zY)
              } finally {
                cY.f()
              }
            }
            return (0, yY.jsxs)("div", {
              ref: function(QY) {
                YY.slider = QY
              },
              className: (0, HY.default)("rangeslider", "rangeslider-".concat(lY), {
                "rangeslider-reverse": BY
              }, vY),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": pY,
              "aria-valuemax": ZY,
              "aria-valuenow": bY,
              "aria-orientation": lY,
              children: [(0, yY.jsx)("div", {
                className: "rangeslider__fill",
                style: AY
              }), (0, yY.jsxs)("div", {
                ref: function(QY) {
                  YY.handle = QY
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: LY,
                tabIndex: 0,
                children: [mY && (0, yY.jsx)("div", {
                  ref: function(QY) {
                    YY.tooltip = QY
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, yY.jsx)("span", {
                    children: this.handleFormat(bY)
                  })
                }), (0, yY.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: CY
                })]
              }), VY && this.renderLabels(PY)]
            })
          }
        }]) && oY(QY.prototype, bY), lY && oY(QY, lY), Object.defineProperty(QY, "prototype", {
          writable: !1
        }), qY
      }(vY.Component);
    DY(AY, "propTypes", {
      min: qY.default.number,
      max: qY.default.number,
      step: qY.default.number,
      value: qY.default.number,
      orientation: qY.default.string,
      tooltip: qY.default.bool,
      reverse: qY.default.bool,
      labels: qY.default.object,
      handleLabel: qY.default.string,
      format: qY.default.func,
      onChangeStart: qY.default.func,
      onChange: qY.default.func,
      onChangeComplete: qY.default.func
    }), DY(AY, "defaultProps", {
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
    var LY = AY;
    QY.default = LY
  },
  9498: (YY, QY, bY) => {
    var lY;
    QY.c = void 0;
    var HY = ((lY = bY(9503)) && lY.__esModule ? lY : {
      default: lY
    }).default;
    QY.c = HY
  },
  9514: (YY, QY) => {
    Object.defineProperty(QY, "__esModule", {
      value: !0
    }), QY.capitalize = function(YY) {
      return YY.charAt(0).toUpperCase() + YY.substr(1)
    }, QY.clamp = function(YY, QY, bY) {
      return Math.min(Math.max(YY, QY), bY)
    }
  },
  7643: (YY, QY, bY) => {
    var lY = bY(7646);

    function HY() {}

    function vY() {}
    vY.resetWarningCache = HY, YY.exports = function() {
      function YY(YY, QY, bY, HY, vY, qY) {
        if (qY !== lY) {
          var BY = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw BY.name = "Invariant Violation", BY
        }
      }

      function QY() {
        return YY
      }
      YY.isRequired = YY;
      var bY = {
        array: YY,
        bigint: YY,
        bool: YY,
        func: YY,
        number: YY,
        object: YY,
        string: YY,
        symbol: YY,
        any: YY,
        arrayOf: QY,
        element: YY,
        elementType: YY,
        instanceOf: QY,
        node: YY,
        objectOf: QY,
        oneOf: QY,
        oneOfType: QY,
        shape: QY,
        exact: QY,
        checkPropTypes: vY,
        resetWarningCache: HY
      };
      return bY.PropTypes = bY, bY
    }
  },
  7636: (YY, QY, bY) => {
    YY.exports = bY(7643)()
  },
  7646: YY => {
    YY.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9511: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => PY
    });
    var lY = function() {
        if ("undefined" !== typeof Map) return Map;

        function YY(YY, QY) {
          var bY = -1;
          return YY.some((function(YY, lY) {
            return YY[0] === QY && (bY = lY, !0)
          })), bY
        }
        return function() {
          function QY() {
            this.__entries__ = []
          }
          return Object.defineProperty(QY.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), QY.prototype.get = function(QY) {
            var bY = YY(this.__entries__, QY),
              lY = this.__entries__[bY];
            return lY && lY[1]
          }, QY.prototype.set = function(QY, bY) {
            var lY = YY(this.__entries__, QY);
            ~lY ? this.__entries__[lY][1] = bY : this.__entries__.push([QY, bY])
          }, QY.prototype.delete = function(QY) {
            var bY = this.__entries__,
              lY = YY(bY, QY);
            ~lY && bY.splice(lY, 1)
          }, QY.prototype.has = function(QY) {
            return !!~YY(this.__entries__, QY)
          }, QY.prototype.clear = function() {
            this.__entries__.splice(0)
          }, QY.prototype.forEach = function(YY, QY) {
            void 0 === QY && (QY = null);
            for (var bY = 0, lY = this.__entries__; bY < lY.length; bY++) {
              var HY = lY[bY];
              YY.call(QY, HY[1], HY[0])
            }
          }, QY
        }()
      }(),
      HY = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      vY = "undefined" !== typeof bY.g && bY.g.Math === Math ? bY.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      qY = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(vY) : function(YY) {
        return setTimeout((function() {
          return YY(Date.now())
        }), 1e3 / 60)
      };
    var BY = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      VY = "undefined" !== typeof MutationObserver,
      yY = function() {
        function YY() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(YY, QY) {
            var bY = !1,
              lY = !1,
              HY = 0;

            function vY() {
              bY && (bY = !1, YY()), lY && VY()
            }

            function BY() {
              qY(vY)
            }

            function VY() {
              var YY = Date.now();
              if (bY) {
                if (YY - HY < 2) return;
                lY = !0
              } else bY = !0, lY = !1, setTimeout(BY, QY);
              HY = YY
            }
            return VY
          }(this.refresh.bind(this), 20)
        }
        return YY.prototype.addObserver = function(YY) {
          ~this.observers_.indexOf(YY) || this.observers_.push(YY), this.connected_ || this.connect_()
        }, YY.prototype.removeObserver = function(YY) {
          var QY = this.observers_,
            bY = QY.indexOf(YY);
          ~bY && QY.splice(bY, 1), !QY.length && this.connected_ && this.disconnect_()
        }, YY.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, YY.prototype.updateObservers_ = function() {
          var YY = this.observers_.filter((function(YY) {
            return YY.gatherActive(), YY.hasActive()
          }));
          return YY.forEach((function(YY) {
            return YY.broadcastActive()
          })), YY.length > 0
        }, YY.prototype.connect_ = function() {
          HY && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), VY ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, YY.prototype.disconnect_ = function() {
          HY && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, YY.prototype.onTransitionEnd_ = function(YY) {
          var QY = YY.propertyName,
            bY = void 0 === QY ? "" : QY;
          BY.some((function(YY) {
            return !!~bY.indexOf(YY)
          })) && this.refresh()
        }, YY.getInstance = function() {
          return this.instance_ || (this.instance_ = new YY), this.instance_
        }, YY.instance_ = null, YY
      }(),
      pY = function(YY, QY) {
        for (var bY = 0, lY = Object.keys(QY); bY < lY.length; bY++) {
          var HY = lY[bY];
          Object.defineProperty(YY, HY, {
            value: QY[HY],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return YY
      },
      ZY = function(YY) {
        return YY && YY.ownerDocument && YY.ownerDocument.defaultView || vY
      },
      fY = eY(0, 0, 0, 0);

    function CY(YY) {
      return parseFloat(YY) || 0
    }

    function oY(YY) {
      for (var QY = [], bY = 1; bY < arguments.length; bY++) QY[bY - 1] = arguments[bY];
      return QY.reduce((function(QY, bY) {
        return QY + CY(YY["border-" + bY + "-width"])
      }), 0)
    }

    function FY(YY) {
      var QY = YY.clientWidth,
        bY = YY.clientHeight;
      if (!QY && !bY) return fY;
      var lY = ZY(YY).getComputedStyle(YY),
        HY = function(YY) {
          for (var QY = {}, bY = 0, lY = ["top", "right", "bottom", "left"]; bY < lY.length; bY++) {
            var HY = lY[bY],
              vY = YY["padding-" + HY];
            QY[HY] = CY(vY)
          }
          return QY
        }(lY),
        vY = HY.left + HY.right,
        qY = HY.top + HY.bottom,
        BY = CY(lY.width),
        VY = CY(lY.height);
      if ("border-box" === lY.boxSizing && (Math.round(BY + vY) !== QY && (BY -= oY(lY, "left", "right") + vY), Math.round(VY + qY) !== bY && (VY -= oY(lY, "top", "bottom") + qY)), ! function(YY) {
          return YY === ZY(YY).document.documentElement
        }(YY)) {
        var yY = Math.round(BY + vY) - QY,
          pY = Math.round(VY + qY) - bY;
        1 !== Math.abs(yY) && (BY -= yY), 1 !== Math.abs(pY) && (VY -= pY)
      }
      return eY(HY.left, HY.top, BY, VY)
    }
    var xY = "undefined" !== typeof SVGGraphicsElement ? function(YY) {
      return YY instanceof ZY(YY).SVGGraphicsElement
    } : function(YY) {
      return YY instanceof ZY(YY).SVGElement && "function" === typeof YY.getBBox
    };

    function KY(YY) {
      return HY ? xY(YY) ? function(YY) {
        var QY = YY.getBBox();
        return eY(0, 0, QY.width, QY.height)
      }(YY) : FY(YY) : fY
    }

    function eY(YY, QY, bY, lY) {
      return {
        x: YY,
        y: QY,
        width: bY,
        height: lY
      }
    }
    var DY = function() {
        function YY(YY) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = eY(0, 0, 0, 0), this.target = YY
        }
        return YY.prototype.isActive = function() {
          var YY = KY(this.target);
          return this.contentRect_ = YY, YY.width !== this.broadcastWidth || YY.height !== this.broadcastHeight
        }, YY.prototype.broadcastRect = function() {
          var YY = this.contentRect_;
          return this.broadcastWidth = YY.width, this.broadcastHeight = YY.height, YY
        }, YY
      }(),
      GY = function(YY, QY) {
        var bY = function(YY) {
          var QY = YY.x,
            bY = YY.y,
            lY = YY.width,
            HY = YY.height,
            vY = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            qY = Object.create(vY.prototype);
          return pY(qY, {
            x: QY,
            y: bY,
            width: lY,
            height: HY,
            top: bY,
            right: QY + lY,
            bottom: HY + bY,
            left: QY
          }), qY
        }(QY);
        pY(this, {
          target: YY,
          contentRect: bY
        })
      },
      AY = function() {
        function YY(YY, QY, bY) {
          if (this.activeObservations_ = [], this.observations_ = new lY, "function" !== typeof YY) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = YY, this.controller_ = QY, this.callbackCtx_ = bY
        }
        return YY.prototype.observe = function(YY) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(YY instanceof ZY(YY).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var QY = this.observations_;
            QY.has(YY) || (QY.set(YY, new DY(YY)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, YY.prototype.unobserve = function(YY) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(YY instanceof ZY(YY).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var QY = this.observations_;
            QY.has(YY) && (QY.delete(YY), QY.size || this.controller_.removeObserver(this))
          }
        }, YY.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, YY.prototype.gatherActive = function() {
          var YY = this;
          this.clearActive(), this.observations_.forEach((function(QY) {
            QY.isActive() && YY.activeObservations_.push(QY)
          }))
        }, YY.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var YY = this.callbackCtx_,
              QY = this.activeObservations_.map((function(YY) {
                return new GY(YY.target, YY.broadcastRect())
              }));
            this.callback_.call(YY, QY, YY), this.clearActive()
          }
        }, YY.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, YY.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, YY
      }(),
      LY = "undefined" !== typeof WeakMap ? new WeakMap : new lY,
      mY = function YY(QY) {
        if (!(this instanceof YY)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var bY = yY.getInstance(),
          lY = new AY(QY, bY, this);
        LY.set(this, lY)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(YY) {
      mY.prototype[YY] = function() {
        var QY;
        return (QY = LY.get(this))[YY].apply(QY, arguments)
      }
    }));
    const PY = "undefined" !== typeof vY.ResizeObserver ? vY.ResizeObserver : mY
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);