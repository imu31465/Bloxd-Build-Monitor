export const id = 299;
export const ids = [299];
export const modules = {
  54177: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ
    });
    class eJ {}
    eJ.AUTOSAMPLERSUFFIX = "Sampler", eJ.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", eJ.ALPHA_DISABLE = 0, eJ.ALPHA_ADD = 1, eJ.ALPHA_COMBINE = 2, eJ.ALPHA_SUBTRACT = 3, eJ.ALPHA_MULTIPLY = 4, eJ.ALPHA_MAXIMIZED = 5, eJ.ALPHA_ONEONE = 6, eJ.ALPHA_PREMULTIPLIED = 7, eJ.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, eJ.ALPHA_INTERPOLATE = 9, eJ.ALPHA_SCREENMODE = 10, eJ.ALPHA_ONEONE_ONEONE = 11, eJ.ALPHA_ALPHATOCOLOR = 12, eJ.ALPHA_REVERSEONEMINUS = 13, eJ.ALPHA_SRC_DSTONEMINUSSRCALPHA = 14, eJ.ALPHA_ONEONE_ONEZERO = 15, eJ.ALPHA_EXCLUSION = 16, eJ.ALPHA_LAYER_ACCUMULATE = 17, eJ.ALPHA_MIN = 18, eJ.ALPHA_MAX = 19, eJ.ALPHA_DUAL_SRC0_ADD_SRC1xDST = 20, eJ.ALPHA_REPLACE_COLOR = 21, eJ.ALPHA_EQUATION_ADD = 0, eJ.ALPHA_EQUATION_SUBSTRACT = 1, eJ.ALPHA_EQUATION_REVERSE_SUBTRACT = 2, eJ.ALPHA_EQUATION_MAX = 3, eJ.ALPHA_EQUATION_MIN = 4, eJ.ALPHA_EQUATION_DARKEN = 5, eJ.DELAYLOADSTATE_NONE = 0, eJ.DELAYLOADSTATE_LOADED = 1, eJ.DELAYLOADSTATE_LOADING = 2, eJ.DELAYLOADSTATE_NOTLOADED = 4, eJ.NEVER = 512, eJ.ALWAYS = 519, eJ.LESS = 513, eJ.EQUAL = 514, eJ.LEQUAL = 515, eJ.GREATER = 516, eJ.GEQUAL = 518, eJ.NOTEQUAL = 517, eJ.KEEP = 7680, eJ.ZERO = 0, eJ.REPLACE = 7681, eJ.INCR = 7682, eJ.DECR = 7683, eJ.INVERT = 5386, eJ.INCR_WRAP = 34055, eJ.DECR_WRAP = 34056, eJ.TEXTURE_CLAMP_ADDRESSMODE = 0, eJ.TEXTURE_WRAP_ADDRESSMODE = 1, eJ.TEXTURE_MIRROR_ADDRESSMODE = 2, eJ.TEXTURE_REPETITION_NONE = 0, eJ.TEXTURE_REPETITION_NOISE_BLEND = 1, eJ.TEXTURE_REPETITION_HEX_TILING = 2, eJ.TEXTURE_REPETITION_TILE_RANDOMIZATION = 3, eJ.TEXTURE_REPETITION_VORONOI_BOMBING = 4, eJ.TEXTURE_CREATIONFLAG_STORAGE = 1, eJ.TEXTUREFORMAT_ALPHA = 0, eJ.TEXTUREFORMAT_LUMINANCE = 1, eJ.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, eJ.TEXTUREFORMAT_RGB = 4, eJ.TEXTUREFORMAT_RGBA = 5, eJ.TEXTUREFORMAT_RED = 6, eJ.TEXTUREFORMAT_R = 6, eJ.TEXTUREFORMAT_R16_UNORM = 33322, eJ.TEXTUREFORMAT_RG16_UNORM = 33324, eJ.TEXTUREFORMAT_RGB16_UNORM = 32852, eJ.TEXTUREFORMAT_RGBA16_UNORM = 32859, eJ.TEXTUREFORMAT_R16_SNORM = 36760, eJ.TEXTUREFORMAT_RG16_SNORM = 36761, eJ.TEXTUREFORMAT_RGB16_SNORM = 36762, eJ.TEXTUREFORMAT_RGBA16_SNORM = 36763, eJ.TEXTUREFORMAT_RG = 7, eJ.TEXTUREFORMAT_RED_INTEGER = 8, eJ.TEXTUREFORMAT_R_INTEGER = 8, eJ.TEXTUREFORMAT_RG_INTEGER = 9, eJ.TEXTUREFORMAT_RGB_INTEGER = 10, eJ.TEXTUREFORMAT_RGBA_INTEGER = 11, eJ.TEXTUREFORMAT_BGRA = 12, eJ.TEXTUREFORMAT_DEPTH24_STENCIL8 = 13, eJ.TEXTUREFORMAT_DEPTH32_FLOAT = 14, eJ.TEXTUREFORMAT_DEPTH16 = 15, eJ.TEXTUREFORMAT_DEPTH24 = 16, eJ.TEXTUREFORMAT_DEPTH24UNORM_STENCIL8 = 17, eJ.TEXTUREFORMAT_DEPTH32FLOAT_STENCIL8 = 18, eJ.TEXTUREFORMAT_STENCIL8 = 19, eJ.TEXTUREFORMAT_UNDEFINED = 4294967295, eJ.TEXTUREFORMAT_COMPRESSED_RGBA_BPTC_UNORM = 36492, eJ.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_BPTC_UNORM = 36493, eJ.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT = 36495, eJ.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_SIGNED_FLOAT = 36494, eJ.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT5 = 33779, eJ.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = 35919, eJ.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT3 = 33778, eJ.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT = 35918, eJ.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT1 = 33777, eJ.TEXTUREFORMAT_COMPRESSED_RGB_S3TC_DXT1 = 33776, eJ.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = 35917, eJ.TEXTUREFORMAT_COMPRESSED_SRGB_S3TC_DXT1_EXT = 35916, eJ.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_4x4 = 37808, eJ.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x4 = 37809, eJ.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x5 = 37810, eJ.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x5 = 37811, eJ.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x6 = 37812, eJ.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x5 = 37813, eJ.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x6 = 37814, eJ.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x8 = 37815, eJ.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x5 = 37816, eJ.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x6 = 37817, eJ.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x8 = 37818, eJ.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x10 = 37819, eJ.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x10 = 37820, eJ.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x12 = 37821, eJ.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = 37840, eJ.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = 37841, eJ.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = 37842, eJ.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = 37843, eJ.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = 37844, eJ.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = 37845, eJ.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = 37846, eJ.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = 37847, eJ.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = 37848, eJ.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = 37849, eJ.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = 37850, eJ.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = 37851, eJ.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = 37852, eJ.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = 37853, eJ.TEXTUREFORMAT_COMPRESSED_RGB_ETC1_WEBGL = 36196, eJ.TEXTUREFORMAT_COMPRESSED_RGB8_ETC2 = 37492, eJ.TEXTUREFORMAT_COMPRESSED_SRGB8_ETC2 = 37493, eJ.TEXTUREFORMAT_COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37494, eJ.TEXTUREFORMAT_COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37495, eJ.TEXTUREFORMAT_COMPRESSED_RGBA8_ETC2_EAC = 37496, eJ.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = 37497, eJ.TEXTURETYPE_UNSIGNED_BYTE = 0, eJ.TEXTURETYPE_UNSIGNED_INT = 0, eJ.TEXTURETYPE_FLOAT = 1, eJ.TEXTURETYPE_HALF_FLOAT = 2, eJ.TEXTURETYPE_BYTE = 3, eJ.TEXTURETYPE_SHORT = 4, eJ.TEXTURETYPE_UNSIGNED_SHORT = 5, eJ.TEXTURETYPE_INT = 6, eJ.TEXTURETYPE_UNSIGNED_INTEGER = 7, eJ.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, eJ.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, eJ.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, eJ.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, eJ.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, eJ.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, eJ.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, eJ.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, eJ.TEXTURETYPE_UNDEFINED = 16, eJ.TEXTURE_2D = 3553, eJ.TEXTURE_2D_ARRAY = 35866, eJ.TEXTURE_CUBE_MAP = 34067, eJ.TEXTURE_CUBE_MAP_ARRAY = 3735928559, eJ.TEXTURE_3D = 32879, eJ.TEXTURE_NEAREST_SAMPLINGMODE = 1, eJ.TEXTURE_NEAREST_NEAREST = 1, eJ.TEXTURE_BILINEAR_SAMPLINGMODE = 2, eJ.TEXTURE_LINEAR_LINEAR = 2, eJ.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, eJ.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, eJ.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, eJ.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, eJ.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, eJ.TEXTURE_NEAREST_LINEAR = 7, eJ.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, eJ.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, eJ.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, eJ.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, eJ.TEXTURE_LINEAR_NEAREST = 12, eJ.TEXTURE_EXPLICIT_MODE = 0, eJ.TEXTURE_SPHERICAL_MODE = 1, eJ.TEXTURE_PLANAR_MODE = 2, eJ.TEXTURE_CUBIC_MODE = 3, eJ.TEXTURE_PROJECTION_MODE = 4, eJ.TEXTURE_SKYBOX_MODE = 5, eJ.TEXTURE_INVCUBIC_MODE = 6, eJ.TEXTURE_EQUIRECTANGULAR_MODE = 7, eJ.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, eJ.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, eJ.TEXTURE_FILTERING_QUALITY_OFFLINE = 4096, eJ.TEXTURE_FILTERING_QUALITY_HIGH = 64, eJ.TEXTURE_FILTERING_QUALITY_MEDIUM = 16, eJ.TEXTURE_FILTERING_QUALITY_LOW = 8, eJ.SCALEMODE_FLOOR = 1, eJ.SCALEMODE_NEAREST = 2, eJ.SCALEMODE_CEILING = 3, eJ.MATERIAL_TextureDirtyFlag = 1, eJ.MATERIAL_LightDirtyFlag = 2, eJ.MATERIAL_FresnelDirtyFlag = 4, eJ.MATERIAL_AttributesDirtyFlag = 8, eJ.MATERIAL_MiscDirtyFlag = 16, eJ.MATERIAL_PrePassDirtyFlag = 32, eJ.MATERIAL_ImageProcessingDirtyFlag = 64, eJ.MATERIAL_AllDirtyFlag = 127, eJ.MATERIAL_TriangleFillMode = 0, eJ.MATERIAL_WireFrameFillMode = 1, eJ.MATERIAL_PointFillMode = 2, eJ.MATERIAL_PointListDrawMode = 3, eJ.MATERIAL_LineListDrawMode = 4, eJ.MATERIAL_LineLoopDrawMode = 5, eJ.MATERIAL_LineStripDrawMode = 6, eJ.MATERIAL_TriangleStripDrawMode = 7, eJ.MATERIAL_TriangleFanDrawMode = 8, eJ.MATERIAL_ClockWiseSideOrientation = 0, eJ.MATERIAL_CounterClockWiseSideOrientation = 1, eJ.MATERIAL_DIFFUSE_MODEL_E_OREN_NAYAR = 0, eJ.MATERIAL_DIFFUSE_MODEL_BURLEY = 1, eJ.MATERIAL_DIFFUSE_MODEL_LAMBERT = 2, eJ.MATERIAL_DIFFUSE_MODEL_LEGACY = 3, eJ.MATERIAL_DIELECTRIC_SPECULAR_MODEL_GLTF = 0, eJ.MATERIAL_DIELECTRIC_SPECULAR_MODEL_OPENPBR = 1, eJ.MATERIAL_CONDUCTOR_SPECULAR_MODEL_GLTF = 0, eJ.MATERIAL_CONDUCTOR_SPECULAR_MODEL_OPENPBR = 1, eJ.ACTION_NothingTrigger = 0, eJ.ACTION_OnPickTrigger = 1, eJ.ACTION_OnLeftPickTrigger = 2, eJ.ACTION_OnRightPickTrigger = 3, eJ.ACTION_OnCenterPickTrigger = 4, eJ.ACTION_OnPickDownTrigger = 5, eJ.ACTION_OnDoublePickTrigger = 6, eJ.ACTION_OnPickUpTrigger = 7, eJ.ACTION_OnPickOutTrigger = 16, eJ.ACTION_OnLongPressTrigger = 8, eJ.ACTION_OnPointerOverTrigger = 9, eJ.ACTION_OnPointerOutTrigger = 10, eJ.ACTION_OnEveryFrameTrigger = 11, eJ.ACTION_OnIntersectionEnterTrigger = 12, eJ.ACTION_OnIntersectionExitTrigger = 13, eJ.ACTION_OnKeyDownTrigger = 14, eJ.ACTION_OnKeyUpTrigger = 15, eJ.PARTICLES_BILLBOARDMODE_Y = 2, eJ.PARTICLES_BILLBOARDMODE_ALL = 7, eJ.PARTICLES_BILLBOARDMODE_STRETCHED = 8, eJ.PARTICLES_BILLBOARDMODE_STRETCHED_LOCAL = 9, eJ.MESHES_CULLINGSTRATEGY_STANDARD = 0, eJ.MESHES_CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, eJ.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, eJ.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, eJ.SCENELOADER_NO_LOGGING = 0, eJ.SCENELOADER_MINIMAL_LOGGING = 1, eJ.SCENELOADER_SUMMARY_LOGGING = 2, eJ.SCENELOADER_DETAILED_LOGGING = 3, eJ.PREPASS_IRRADIANCE_LEGACY_TEXTURE_TYPE = 0, eJ.PREPASS_POSITION_TEXTURE_TYPE = 1, eJ.PREPASS_VELOCITY_TEXTURE_TYPE = 2, eJ.PREPASS_REFLECTIVITY_TEXTURE_TYPE = 3, eJ.PREPASS_COLOR_TEXTURE_TYPE = 4, eJ.PREPASS_DEPTH_TEXTURE_TYPE = 5, eJ.PREPASS_NORMAL_TEXTURE_TYPE = 6, eJ.PREPASS_ALBEDO_SQRT_TEXTURE_TYPE = 7, eJ.PREPASS_WORLD_NORMAL_TEXTURE_TYPE = 8, eJ.PREPASS_LOCAL_POSITION_TEXTURE_TYPE = 9, eJ.PREPASS_SCREENSPACE_DEPTH_TEXTURE_TYPE = 10, eJ.PREPASS_VELOCITY_LINEAR_TEXTURE_TYPE = 11, eJ.PREPASS_ALBEDO_TEXTURE_TYPE = 12, eJ.PREPASS_NORMALIZED_VIEW_DEPTH_TEXTURE_TYPE = 13, eJ.PREPASS_IRRADIANCE_TEXTURE_TYPE = 14, eJ.PREPASS_OBJECT_ID_TEXTURE_TYPE = 15, eJ.PREPASS_MESH_BLEND_TAG_TEXTURE_TYPE = 16, eJ.BUFFER_CREATIONFLAG_READ = 1, eJ.BUFFER_CREATIONFLAG_WRITE = 2, eJ.BUFFER_CREATIONFLAG_READWRITE = 3, eJ.BUFFER_CREATIONFLAG_UNIFORM = 4, eJ.BUFFER_CREATIONFLAG_VERTEX = 8, eJ.BUFFER_CREATIONFLAG_INDEX = 16, eJ.BUFFER_CREATIONFLAG_STORAGE = 32, eJ.BUFFER_CREATIONFLAG_INDIRECT = 64, eJ.RENDERPASS_MAIN = 0, eJ.INPUT_ALT_KEY = 18, eJ.INPUT_CTRL_KEY = 17, eJ.INPUT_META_KEY1 = 91, eJ.INPUT_META_KEY2 = 92, eJ.INPUT_META_KEY3 = 93, eJ.INPUT_SHIFT_KEY = 16, eJ.SNAPSHOTRENDERING_STANDARD = 0, eJ.SNAPSHOTRENDERING_FAST = 1, eJ.PERSPECTIVE_CAMERA = 0, eJ.ORTHOGRAPHIC_CAMERA = 1, eJ.FOVMODE_VERTICAL_FIXED = 0, eJ.FOVMODE_HORIZONTAL_FIXED = 1, eJ.RIG_MODE_NONE = 0, eJ.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, eJ.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, eJ.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, eJ.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, eJ.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, eJ.RIG_MODE_VR = 20, eJ.RIG_MODE_CUSTOM = 22, eJ.MAX_SUPPORTED_UV_SETS = 6, eJ.GL_ALPHA_EQUATION_ADD = 32774, eJ.GL_ALPHA_EQUATION_MIN = 32775, eJ.GL_ALPHA_EQUATION_MAX = 32776, eJ.GL_ALPHA_EQUATION_SUBTRACT = 32778, eJ.GL_ALPHA_EQUATION_REVERSE_SUBTRACT = 32779, eJ.GL_ALPHA_FUNCTION_SRC = 768, eJ.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_COLOR = 769, eJ.GL_ALPHA_FUNCTION_SRC_ALPHA = 770, eJ.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_ALPHA = 771, eJ.GL_ALPHA_FUNCTION_DST_ALPHA = 772, eJ.GL_ALPHA_FUNCTION_ONE_MINUS_DST_ALPHA = 773, eJ.GL_ALPHA_FUNCTION_DST_COLOR = 774, eJ.GL_ALPHA_FUNCTION_ONE_MINUS_DST_COLOR = 775, eJ.GL_ALPHA_FUNCTION_SRC_ALPHA_SATURATED = 776, eJ.GL_ALPHA_FUNCTION_CONSTANT_COLOR = 32769, eJ.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_COLOR = 32770, eJ.GL_ALPHA_FUNCTION_CONSTANT_ALPHA = 32771, eJ.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_ALPHA = 32772, eJ.GL_ALPHA_FUNCTION_SRC1_COLOR = 35065, eJ.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_COLOR = 35066, eJ.GL_ALPHA_FUNCTION_SRC1_ALPHA = 34185, eJ.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_ALPHA = 35067, eJ.SnippetUrl = "https://snippet.babylonjs.com", eJ.FOGMODE_NONE = 0, eJ.FOGMODE_EXP = 1, eJ.FOGMODE_EXP2 = 2, eJ.FOGMODE_LINEAR = 3, eJ.BYTE = 5120, eJ.UNSIGNED_BYTE = 5121, eJ.SHORT = 5122, eJ.UNSIGNED_SHORT = 5123, eJ.INT = 5124, eJ.UNSIGNED_INT = 5125, eJ.FLOAT = 5126, eJ.HALF_FLOAT = 5131, eJ.PositionKind = "position", eJ.NormalKind = "normal", eJ.TangentKind = "tangent", eJ.UVKind = "uv", eJ.UV2Kind = "uv2", eJ.UV3Kind = "uv3", eJ.UV4Kind = "uv4", eJ.UV5Kind = "uv5", eJ.UV6Kind = "uv6", eJ.ColorKind = "color", eJ.ColorInstanceKind = "instanceColor", eJ.MatricesIndicesKind = "matricesIndices", eJ.MatricesWeightsKind = "matricesWeights", eJ.MatricesIndicesExtraKind = "matricesIndicesExtra", eJ.MatricesWeightsExtraKind = "matricesWeightsExtra", eJ.ANIMATIONTYPE_FLOAT = 0, eJ.ANIMATIONTYPE_VECTOR3 = 1, eJ.ANIMATIONTYPE_QUATERNION = 2, eJ.ANIMATIONTYPE_MATRIX = 3, eJ.ANIMATIONTYPE_COLOR3 = 4, eJ.ANIMATIONTYPE_COLOR4 = 7, eJ.ANIMATIONTYPE_VECTOR2 = 5, eJ.ANIMATIONTYPE_SIZE = 6, eJ.ShadowMinZ = 0, eJ.ShadowMaxZ = 1e4, eJ.OUTLINELAYER_SAMPLING_TRIDIRECTIONAL = 0, eJ.OUTLINELAYER_SAMPLING_OCTADIRECTIONAL = 1
  },
  54155: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => xJ
    });
    var eJ = cJ(41949),
      sJ = cJ(41952),
      nJ = cJ(38579),
      WJ = cJ(42213),
      PJ = cJ(42170);
    let xJ = (() => {
      var JJ;
      let ZJ, cJ, xJ, FJ, iJ = WJ.c,
        hJ = [];
      return JJ = class extends iJ {
        constructor() {
          super(...arguments), this._position = (0, eJ.i)(this, hJ), this._needProjectionMatrixCompute = !0, this._viewMatrix = nJ.e.Identity(), this._projectionMatrix = nJ.e.Identity()
        }
        _setPosition(JJ) {
          this._position = JJ
        }
        get position() {
          return this._position
        }
        set position(JJ) {
          this._setPosition(JJ)
        }
        _setDirection(JJ) {
          this._direction = JJ
        }
        get direction() {
          return this._direction
        }
        set direction(JJ) {
          this._setDirection(JJ)
        }
        get shadowMinZ() {
          return this._shadowMinZ
        }
        set shadowMinZ(JJ) {
          this._shadowMinZ = JJ, this.forceProjectionMatrixCompute()
        }
        get shadowMaxZ() {
          return this._shadowMaxZ
        }
        set shadowMaxZ(JJ) {
          this._shadowMaxZ = JJ, this.forceProjectionMatrixCompute()
        }
        computeTransformedInformation() {
          return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = nJ.o.Zero()), nJ.o.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDirection || (this.transformedDirection = nJ.o.Zero()), nJ.o.TransformNormalToRef(this.direction, this.parent.getWorldMatrix(), this.transformedDirection)), !0)
        }
        getDepthScale() {
          return 50
        }
        getShadowDirection(JJ) {
          return this.transformedDirection ? this.transformedDirection : this.direction
        }
        getAbsolutePosition() {
          return this.transformedPosition ? this.transformedPosition : this.position
        }
        setDirectionToTarget(JJ) {
          return this.direction = nJ.o.Normalize(JJ.subtract(this.position)), this.direction
        }
        getRotation() {
          this.direction.normalize();
          const JJ = nJ.o.Cross(this.direction, PJ.c.Y),
            ZJ = nJ.o.Cross(JJ, this.direction);
          return nJ.o.RotationFromAxis(JJ, ZJ, this.direction)
        }
        needCube() {
          return !1
        }
        needProjectionMatrixCompute() {
          return this._needProjectionMatrixCompute
        }
        forceProjectionMatrixCompute() {
          this._needProjectionMatrixCompute = !0
        }
        _initCache() {
          super._initCache(), this._cache.position = nJ.o.Zero()
        }
        _isSynchronized() {
          return !!this._cache.position.equals(this.position)
        }
        computeWorldMatrix(JJ) {
          return !JJ && this.isSynchronized() ? (this._currentRenderId = this.rM().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.yV(this.position), this._worldMatrix || (this._worldMatrix = nJ.e.Identity()), nJ.e.TranslationToRef(this.position.x, this.position.y, this.position.z, this._worldMatrix), this.parent && this.parent.getWorldMatrix && (this._worldMatrix.multiplyToRef(this.parent.getWorldMatrix(), this._worldMatrix), this._markSyncedWithParent()), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix)
        }
        getDepthMinZ(JJ) {
          return void 0 !== this.shadowMinZ ? this.shadowMinZ : JJ?.minZ || 0
        }
        getDepthMaxZ(JJ) {
          return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : JJ?.maxZ || 1e4
        }
        setShadowProjectionMatrix(JJ, ZJ, cJ) {
          return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(ZJ, cJ, JJ) : this._setDefaultShadowProjectionMatrix(JJ, ZJ, cJ), this
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
        }
        getViewMatrix(JJ) {
          const ZJ = nJ.k.Jt[0];
          let cJ = this.position;
          this.computeTransformedInformation() && (cJ = this.transformedPosition), nJ.o.NormalizeToRef(this.getShadowDirection(JJ), ZJ), 1 === Math.abs(nJ.o.Dot(ZJ, nJ.o.Up())) && (ZJ.z = 1e-13);
          const eJ = nJ.k.Jt[1];
          return cJ.addToRef(ZJ, eJ), nJ.e.LookAtLHToRef(cJ, eJ, nJ.o.Up(), this._viewMatrix), this._viewMatrix
        }
        getProjectionMatrix(JJ, ZJ) {
          return this.setShadowProjectionMatrix(this._projectionMatrix, JJ ?? this._viewMatrix, ZJ ?? []), this._projectionMatrix
        }
      }, (() => {
        const nJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(iJ[Symbol.metadata] ?? null) : void 0;
        ZJ = [(0, sJ.F)()], cJ = [(0, sJ.F)()], xJ = [(0, sJ.I)()], FJ = [(0, sJ.I)()], (0, eJ.h)(JJ, null, ZJ, {
          kind: "getter",
          name: "position",
          static: !1,
          private: !1,
          access: {
            has: JJ => "position" in JJ,
            get: JJ => JJ.position
          },
          metadata: nJ
        }, null, hJ), (0, eJ.h)(JJ, null, cJ, {
          kind: "getter",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: JJ => "direction" in JJ,
            get: JJ => JJ.direction
          },
          metadata: nJ
        }, null, hJ), (0, eJ.h)(JJ, null, xJ, {
          kind: "getter",
          name: "shadowMinZ",
          static: !1,
          private: !1,
          access: {
            has: JJ => "shadowMinZ" in JJ,
            get: JJ => JJ.shadowMinZ
          },
          metadata: nJ
        }, null, hJ), (0, eJ.h)(JJ, null, FJ, {
          kind: "getter",
          name: "shadowMaxZ",
          static: !1,
          private: !1,
          access: {
            has: JJ => "shadowMaxZ" in JJ,
            get: JJ => JJ.shadowMaxZ
          },
          metadata: nJ
        }, null, hJ), nJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: nJ
        })
      })(), JJ
    })()
  },
  54168: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ
    });
    var eJ = cJ(42449);
    class sJ extends eJ.f {
      constructor(JJ, ZJ, cJ, sJ, nJ) {
        let WJ = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          PJ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          xJ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
          FJ = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          iJ = arguments.length > 9 ? arguments[9] : void 0,
          hJ = arguments.length > 10 ? arguments[10] : void 0,
          SJ = arguments.length > 11 ? arguments[11] : void 0,
          RJ = arguments.length > 12 ? arguments[12] : void 0;
        super(null, nJ, !WJ, PJ, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, iJ), this.format = sJ, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== FJ || (xJ = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== FJ || (xJ = 1), this._texture = this._engine.createRawTexture(JJ, ZJ, cJ, sJ, WJ, PJ, xJ, null, FJ, iJ ?? 0, hJ ?? !1, RJ), this.wrapU = eJ.f.CLAMP_ADDRESSMODE, this.wrapV = eJ.f.CLAMP_ADDRESSMODE, this._waitingForData = !!SJ && !JJ)
      }
      update(JJ) {
        this.updateMipLevel(JJ, 0)
      }
      updateMipLevel(JJ, ZJ) {
        this._getEngine().updateRawTexture(this._texture, JJ, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, ZJ), this._waitingForData = !1
      }
      clone() {
        if (!this._texture) return super.clone();
        const JJ = new sJ(null, this.getSize().width, this.getSize().height, this.format, this.rM(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
        return JJ._texture = this._texture, this._texture.incrementReferences(), JJ
      }
      isReady() {
        return super.isReady() && !this._waitingForData
      }
      static CreateLuminanceTexture(JJ, ZJ, cJ, eJ) {
        return new sJ(JJ, ZJ, cJ, 1, eJ, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateLuminanceAlphaTexture(JJ, ZJ, cJ, eJ) {
        return new sJ(JJ, ZJ, cJ, 2, eJ, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateAlphaTexture(JJ, ZJ, cJ, eJ) {
        return new sJ(JJ, ZJ, cJ, 0, eJ, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateRGBTexture(JJ, ZJ, cJ, eJ) {
        return new sJ(JJ, ZJ, cJ, 4, eJ, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9])
      }
      static CreateRGBATexture(JJ, ZJ, cJ, eJ) {
        return new sJ(JJ, ZJ, cJ, 5, eJ, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9], arguments.length > 10 && void 0 !== arguments[10] && arguments[10])
      }
      static CreateRGBAStorageTexture(JJ, ZJ, cJ, eJ) {
        return new sJ(JJ, ZJ, cJ, 5, eJ, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, 1, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }
      static CreateRTexture(JJ, ZJ, cJ, nJ) {
        let WJ = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          PJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          xJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : eJ.f.TRILINEAR_SAMPLINGMODE;
        return new sJ(JJ, ZJ, cJ, 6, nJ, WJ, PJ, xJ, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
      }
      static CreateRStorageTexture(JJ, ZJ, cJ, nJ) {
        let WJ = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          PJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          xJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : eJ.f.TRILINEAR_SAMPLINGMODE;
        return new sJ(JJ, ZJ, cJ, 6, nJ, WJ, PJ, xJ, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
      }
    }
  },
  54212: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ.e
    });
    var eJ = cJ(42403);
    (0, eJ.g)()
  },
  54157: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ.e
    });
    var eJ = cJ(42428);
    (0, eJ.g)()
  },
  42428: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => SJ,
      g: () => tJ
    });
    var eJ, sJ, nJ = cJ(38702),
      WJ = cJ(42085),
      PJ = cJ(42366),
      xJ = cJ(42435),
      FJ = cJ(42243),
      iJ = cJ(42440),
      hJ = cJ(41835);
    class SJ extends PJ.b {
      _isShaderMaterial(JJ) {
        return !!JJ && "ShaderMaterial" === JJ.getClassName()
      }
      constructor(JJ) {
        let ZJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          eJ = arguments.length > 5 ? arguments[5] : void 0,
          sJ = arguments.length > 6 ? arguments[6] : void 0,
          PJ = arguments.length > 7 ? arguments[7] : void 0;
        super(JJ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, ZJ, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = eJ, this.useVertexAlpha = sJ, this.color = new nJ.b(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, ZJ && (this.color = ZJ.color.clone(), this.alpha = ZJ.alpha, this.useVertexColor = ZJ.useVertexColor, this.useVertexAlpha = ZJ.useVertexAlpha), this.intersectionThreshold = .1;
        const xJ = {
          attributes: [WJ.j.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? xJ.defines.push("#define VERTEXALPHA") : xJ.needAlphaBlending = !1, this.useVertexColor ? (xJ.defines.push("#define VERTEXCOLOR"), xJ.attributes.push(WJ.j.ColorKind)) : (xJ.uniforms.push("color"), this._color4 = new nJ.f), PJ) this.material = PJ;
        else {
          this.rM().TC().isWebGPU && !SJ.ForceGLSL && (this._shaderLanguage = 1), xJ.shaderLanguage = this._shaderLanguage, xJ.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([cJ.e(663).then((() => cJ(55195))), cJ.e(669).then((() => cJ(55200)))]) : await Promise.all([cJ.e(645).then((() => cJ(55203))), cJ.e(651).then((() => cJ(55210)))])
          };
          const JJ = new iJ.r("colorShader", this.rM(), "color", xJ, !1);
          JJ.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(JJ)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(JJ) {
        const ZJ = this.material;
        if (ZJ === JJ) return;
        const cJ = ZJ && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(JJ), cJ && ZJ?.dispose()
      }
      _setInternalMaterial(JJ) {
        this._setMaterial(JJ), this.material && (this.material.fillMode = FJ.b.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(JJ) {}
      _bind(JJ, ZJ) {
        if (!this._geometry) return this;
        const cJ = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(ZJ, cJ) : this._geometry._bind(ZJ, cJ, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: JJ,
            g: ZJ,
            b: cJ
          } = this.color;
          this._color4.set(JJ, ZJ, cJ, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(JJ, ZJ, cJ) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const eJ = this.rM().TC();
        return this._unIndexed ? eJ.drawArraysType(FJ.b.LineListDrawMode, JJ.verticesStart, JJ.verticesCount, cJ) : eJ.drawElementsType(FJ.b.LineListDrawMode, JJ.indexStart, JJ.indexCount, cJ), this
      }
      dispose(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || ZJ) && this.material?.dispose(!1, !1, !0), super.dispose(JJ)
      }
      clone(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        if (ZJ && void 0 === ZJ._addToSceneRootNodes) {
          const cJ = ZJ;
          return cJ.source = this, new SJ(JJ, this.rM(), cJ.parent, cJ.source, cJ.doNotCloneChildren)
        }
        return new SJ(JJ, this.rM(), ZJ, this, cJ)
      }
      createInstance(JJ) {
        const ZJ = new RJ(JJ, this);
        if (this.mY) {
          ZJ.mY = {};
          for (const JJ in this.mY) ZJ.mY[JJ] = this.mY[JJ]
        }
        return ZJ
      }
      serialize(JJ) {
        super.serialize(JJ), JJ.color = this.color.gsJ(), JJ.alpha = this.alpha
      }
      static Parse(JJ, ZJ) {
        const cJ = new SJ(JJ.name, ZJ);
        return cJ.color = nJ.b.FromArray(JJ.color), cJ.alpha = JJ.alpha, cJ
      }
    }
    SJ.ForceGLSL = !1;
    class RJ extends xJ.e {
      constructor(JJ, ZJ) {
        super(JJ, ZJ), this.intersectionThreshold = ZJ.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let CJ = !1;

    function tJ() {
      CJ || (CJ = !0, PJ.b._LinesMeshParser = (JJ, ZJ) => SJ.Parse(JJ, ZJ))
    }(eJ = SJ.prototype).enableEdgesRendering ?? (eJ.enableEdgesRendering = (0, hJ.g)("LinesMesh", "enableEdgesRendering")), (sJ = RJ.prototype).enableEdgesRendering ?? (sJ.enableEdgesRendering = (0, hJ.g)("InstancedLinesMesh", "enableEdgesRendering"))
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);