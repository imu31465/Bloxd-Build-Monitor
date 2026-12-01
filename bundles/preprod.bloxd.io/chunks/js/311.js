export const id = 311;
export const ids = [311];
export const modules = {
  54988: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => HF
    });
    class HF {}
    HF.AUTOSAMPLERSUFFIX = "Sampler", HF.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", HF.ALPHA_DISABLE = 0, HF.ALPHA_ADD = 1, HF.ALPHA_COMBINE = 2, HF.ALPHA_SUBTRACT = 3, HF.ALPHA_MULTIPLY = 4, HF.ALPHA_MAXIMIZED = 5, HF.ALPHA_ONEONE = 6, HF.ALPHA_PREMULTIPLIED = 7, HF.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, HF.ALPHA_INTERPOLATE = 9, HF.ALPHA_SCREENMODE = 10, HF.ALPHA_ONEONE_ONEONE = 11, HF.ALPHA_ALPHATOCOLOR = 12, HF.ALPHA_REVERSEONEMINUS = 13, HF.ALPHA_SRC_DSTONEMINUSSRCALPHA = 14, HF.ALPHA_ONEONE_ONEZERO = 15, HF.ALPHA_EXCLUSION = 16, HF.ALPHA_LAYER_ACCUMULATE = 17, HF.ALPHA_MIN = 18, HF.ALPHA_MAX = 19, HF.ALPHA_DUAL_SRC0_ADD_SRC1xDST = 20, HF.ALPHA_REPLACE_COLOR = 21, HF.ALPHA_EQUATION_ADD = 0, HF.ALPHA_EQUATION_SUBSTRACT = 1, HF.ALPHA_EQUATION_REVERSE_SUBTRACT = 2, HF.ALPHA_EQUATION_MAX = 3, HF.ALPHA_EQUATION_MIN = 4, HF.ALPHA_EQUATION_DARKEN = 5, HF.DELAYLOADSTATE_NONE = 0, HF.DELAYLOADSTATE_LOADED = 1, HF.DELAYLOADSTATE_LOADING = 2, HF.DELAYLOADSTATE_NOTLOADED = 4, HF.NEVER = 512, HF.ALWAYS = 519, HF.LESS = 513, HF.EQUAL = 514, HF.LEQUAL = 515, HF.GREATER = 516, HF.GEQUAL = 518, HF.NOTEQUAL = 517, HF.KEEP = 7680, HF.ZERO = 0, HF.REPLACE = 7681, HF.INCR = 7682, HF.DECR = 7683, HF.INVERT = 5386, HF.INCR_WRAP = 34055, HF.DECR_WRAP = 34056, HF.TEXTURE_CLAMP_ADDRESSMODE = 0, HF.TEXTURE_WRAP_ADDRESSMODE = 1, HF.TEXTURE_MIRROR_ADDRESSMODE = 2, HF.TEXTURE_REPETITION_NONE = 0, HF.TEXTURE_REPETITION_NOISE_BLEND = 1, HF.TEXTURE_REPETITION_HEX_TILING = 2, HF.TEXTURE_REPETITION_TILE_RANDOMIZATION = 3, HF.TEXTURE_REPETITION_VORONOI_BOMBING = 4, HF.TEXTURE_CREATIONFLAG_STORAGE = 1, HF.TEXTUREFORMAT_ALPHA = 0, HF.TEXTUREFORMAT_LUMINANCE = 1, HF.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, HF.TEXTUREFORMAT_RGB = 4, HF.TEXTUREFORMAT_RGBA = 5, HF.TEXTUREFORMAT_RED = 6, HF.TEXTUREFORMAT_R = 6, HF.TEXTUREFORMAT_R16_UNORM = 33322, HF.TEXTUREFORMAT_RG16_UNORM = 33324, HF.TEXTUREFORMAT_RGB16_UNORM = 32852, HF.TEXTUREFORMAT_RGBA16_UNORM = 32859, HF.TEXTUREFORMAT_R16_SNORM = 36760, HF.TEXTUREFORMAT_RG16_SNORM = 36761, HF.TEXTUREFORMAT_RGB16_SNORM = 36762, HF.TEXTUREFORMAT_RGBA16_SNORM = 36763, HF.TEXTUREFORMAT_RG = 7, HF.TEXTUREFORMAT_RED_INTEGER = 8, HF.TEXTUREFORMAT_R_INTEGER = 8, HF.TEXTUREFORMAT_RG_INTEGER = 9, HF.TEXTUREFORMAT_RGB_INTEGER = 10, HF.TEXTUREFORMAT_RGBA_INTEGER = 11, HF.TEXTUREFORMAT_BGRA = 12, HF.TEXTUREFORMAT_DEPTH24_STENCIL8 = 13, HF.TEXTUREFORMAT_DEPTH32_FLOAT = 14, HF.TEXTUREFORMAT_DEPTH16 = 15, HF.TEXTUREFORMAT_DEPTH24 = 16, HF.TEXTUREFORMAT_DEPTH24UNORM_STENCIL8 = 17, HF.TEXTUREFORMAT_DEPTH32FLOAT_STENCIL8 = 18, HF.TEXTUREFORMAT_STENCIL8 = 19, HF.TEXTUREFORMAT_UNDEFINED = 4294967295, HF.TEXTUREFORMAT_COMPRESSED_RGBA_BPTC_UNORM = 36492, HF.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_BPTC_UNORM = 36493, HF.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT = 36495, HF.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_SIGNED_FLOAT = 36494, HF.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT5 = 33779, HF.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = 35919, HF.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT3 = 33778, HF.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT = 35918, HF.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT1 = 33777, HF.TEXTUREFORMAT_COMPRESSED_RGB_S3TC_DXT1 = 33776, HF.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = 35917, HF.TEXTUREFORMAT_COMPRESSED_SRGB_S3TC_DXT1_EXT = 35916, HF.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_4x4 = 37808, HF.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x4 = 37809, HF.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x5 = 37810, HF.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x5 = 37811, HF.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x6 = 37812, HF.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x5 = 37813, HF.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x6 = 37814, HF.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x8 = 37815, HF.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x5 = 37816, HF.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x6 = 37817, HF.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x8 = 37818, HF.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x10 = 37819, HF.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x10 = 37820, HF.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x12 = 37821, HF.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = 37840, HF.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = 37841, HF.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = 37842, HF.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = 37843, HF.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = 37844, HF.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = 37845, HF.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = 37846, HF.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = 37847, HF.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = 37848, HF.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = 37849, HF.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = 37850, HF.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = 37851, HF.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = 37852, HF.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = 37853, HF.TEXTUREFORMAT_COMPRESSED_RGB_ETC1_WEBGL = 36196, HF.TEXTUREFORMAT_COMPRESSED_RGB8_ETC2 = 37492, HF.TEXTUREFORMAT_COMPRESSED_SRGB8_ETC2 = 37493, HF.TEXTUREFORMAT_COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37494, HF.TEXTUREFORMAT_COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37495, HF.TEXTUREFORMAT_COMPRESSED_RGBA8_ETC2_EAC = 37496, HF.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = 37497, HF.TEXTURETYPE_UNSIGNED_BYTE = 0, HF.TEXTURETYPE_UNSIGNED_INT = 0, HF.TEXTURETYPE_FLOAT = 1, HF.TEXTURETYPE_HALF_FLOAT = 2, HF.TEXTURETYPE_BYTE = 3, HF.TEXTURETYPE_SHORT = 4, HF.TEXTURETYPE_UNSIGNED_SHORT = 5, HF.TEXTURETYPE_INT = 6, HF.TEXTURETYPE_UNSIGNED_INTEGER = 7, HF.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, HF.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, HF.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, HF.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, HF.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, HF.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, HF.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, HF.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, HF.TEXTURETYPE_UNDEFINED = 16, HF.TEXTURE_2D = 3553, HF.TEXTURE_2D_ARRAY = 35866, HF.TEXTURE_CUBE_MAP = 34067, HF.TEXTURE_CUBE_MAP_ARRAY = 3735928559, HF.TEXTURE_3D = 32879, HF.TEXTURE_NEAREST_SAMPLINGMODE = 1, HF.TEXTURE_NEAREST_NEAREST = 1, HF.TEXTURE_BILINEAR_SAMPLINGMODE = 2, HF.TEXTURE_LINEAR_LINEAR = 2, HF.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, HF.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, HF.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, HF.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, HF.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, HF.TEXTURE_NEAREST_LINEAR = 7, HF.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, HF.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, HF.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, HF.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, HF.TEXTURE_LINEAR_NEAREST = 12, HF.TEXTURE_EXPLICIT_MODE = 0, HF.TEXTURE_SPHERICAL_MODE = 1, HF.TEXTURE_PLANAR_MODE = 2, HF.TEXTURE_CUBIC_MODE = 3, HF.TEXTURE_PROJECTION_MODE = 4, HF.TEXTURE_SKYBOX_MODE = 5, HF.TEXTURE_INVCUBIC_MODE = 6, HF.TEXTURE_EQUIRECTANGULAR_MODE = 7, HF.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, HF.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, HF.TEXTURE_FILTERING_QUALITY_OFFLINE = 4096, HF.TEXTURE_FILTERING_QUALITY_HIGH = 64, HF.TEXTURE_FILTERING_QUALITY_MEDIUM = 16, HF.TEXTURE_FILTERING_QUALITY_LOW = 8, HF.SCALEMODE_FLOOR = 1, HF.SCALEMODE_NEAREST = 2, HF.SCALEMODE_CEILING = 3, HF.MATERIAL_TextureDirtyFlag = 1, HF.MATERIAL_LightDirtyFlag = 2, HF.MATERIAL_FresnelDirtyFlag = 4, HF.MATERIAL_AttributesDirtyFlag = 8, HF.MATERIAL_MiscDirtyFlag = 16, HF.MATERIAL_PrePassDirtyFlag = 32, HF.MATERIAL_ImageProcessingDirtyFlag = 64, HF.MATERIAL_AllDirtyFlag = 127, HF.MATERIAL_TriangleFillMode = 0, HF.MATERIAL_WireFrameFillMode = 1, HF.MATERIAL_PointFillMode = 2, HF.MATERIAL_PointListDrawMode = 3, HF.MATERIAL_LineListDrawMode = 4, HF.MATERIAL_LineLoopDrawMode = 5, HF.MATERIAL_LineStripDrawMode = 6, HF.MATERIAL_TriangleStripDrawMode = 7, HF.MATERIAL_TriangleFanDrawMode = 8, HF.MATERIAL_ClockWiseSideOrientation = 0, HF.MATERIAL_CounterClockWiseSideOrientation = 1, HF.MATERIAL_DIFFUSE_MODEL_E_OREN_NAYAR = 0, HF.MATERIAL_DIFFUSE_MODEL_BURLEY = 1, HF.MATERIAL_DIFFUSE_MODEL_LAMBERT = 2, HF.MATERIAL_DIFFUSE_MODEL_LEGACY = 3, HF.MATERIAL_DIELECTRIC_SPECULAR_MODEL_GLTF = 0, HF.MATERIAL_DIELECTRIC_SPECULAR_MODEL_OPENPBR = 1, HF.MATERIAL_CONDUCTOR_SPECULAR_MODEL_GLTF = 0, HF.MATERIAL_CONDUCTOR_SPECULAR_MODEL_OPENPBR = 1, HF.ACTION_NothingTrigger = 0, HF.ACTION_OnPickTrigger = 1, HF.ACTION_OnLeftPickTrigger = 2, HF.ACTION_OnRightPickTrigger = 3, HF.ACTION_OnCenterPickTrigger = 4, HF.ACTION_OnPickDownTrigger = 5, HF.ACTION_OnDoublePickTrigger = 6, HF.ACTION_OnPickUpTrigger = 7, HF.ACTION_OnPickOutTrigger = 16, HF.ACTION_OnLongPressTrigger = 8, HF.ACTION_OnPointerOverTrigger = 9, HF.ACTION_OnPointerOutTrigger = 10, HF.ACTION_OnEveryFrameTrigger = 11, HF.ACTION_OnIntersectionEnterTrigger = 12, HF.ACTION_OnIntersectionExitTrigger = 13, HF.ACTION_OnKeyDownTrigger = 14, HF.ACTION_OnKeyUpTrigger = 15, HF.PARTICLES_BILLBOARDMODE_Y = 2, HF.PARTICLES_BILLBOARDMODE_ALL = 7, HF.PARTICLES_BILLBOARDMODE_STRETCHED = 8, HF.PARTICLES_BILLBOARDMODE_STRETCHED_LOCAL = 9, HF.MESHES_CULLINGSTRATEGY_STANDARD = 0, HF.MESHES_CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, HF.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, HF.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, HF.SCENELOADER_NO_LOGGING = 0, HF.SCENELOADER_MINIMAL_LOGGING = 1, HF.SCENELOADER_SUMMARY_LOGGING = 2, HF.SCENELOADER_DETAILED_LOGGING = 3, HF.PREPASS_IRRADIANCE_LEGACY_TEXTURE_TYPE = 0, HF.PREPASS_POSITION_TEXTURE_TYPE = 1, HF.PREPASS_VELOCITY_TEXTURE_TYPE = 2, HF.PREPASS_REFLECTIVITY_TEXTURE_TYPE = 3, HF.PREPASS_COLOR_TEXTURE_TYPE = 4, HF.PREPASS_DEPTH_TEXTURE_TYPE = 5, HF.PREPASS_NORMAL_TEXTURE_TYPE = 6, HF.PREPASS_ALBEDO_SQRT_TEXTURE_TYPE = 7, HF.PREPASS_WORLD_NORMAL_TEXTURE_TYPE = 8, HF.PREPASS_LOCAL_POSITION_TEXTURE_TYPE = 9, HF.PREPASS_SCREENSPACE_DEPTH_TEXTURE_TYPE = 10, HF.PREPASS_VELOCITY_LINEAR_TEXTURE_TYPE = 11, HF.PREPASS_ALBEDO_TEXTURE_TYPE = 12, HF.PREPASS_NORMALIZED_VIEW_DEPTH_TEXTURE_TYPE = 13, HF.PREPASS_IRRADIANCE_TEXTURE_TYPE = 14, HF.PREPASS_OBJECT_ID_TEXTURE_TYPE = 15, HF.PREPASS_MESH_BLEND_TAG_TEXTURE_TYPE = 16, HF.BUFFER_CREATIONFLAG_READ = 1, HF.BUFFER_CREATIONFLAG_WRITE = 2, HF.BUFFER_CREATIONFLAG_READWRITE = 3, HF.BUFFER_CREATIONFLAG_UNIFORM = 4, HF.BUFFER_CREATIONFLAG_VERTEX = 8, HF.BUFFER_CREATIONFLAG_INDEX = 16, HF.BUFFER_CREATIONFLAG_STORAGE = 32, HF.BUFFER_CREATIONFLAG_INDIRECT = 64, HF.RENDERPASS_MAIN = 0, HF.INPUT_ALT_KEY = 18, HF.INPUT_CTRL_KEY = 17, HF.INPUT_META_KEY1 = 91, HF.INPUT_META_KEY2 = 92, HF.INPUT_META_KEY3 = 93, HF.INPUT_SHIFT_KEY = 16, HF.SNAPSHOTRENDERING_STANDARD = 0, HF.SNAPSHOTRENDERING_FAST = 1, HF.PERSPECTIVE_CAMERA = 0, HF.ORTHOGRAPHIC_CAMERA = 1, HF.FOVMODE_VERTICAL_FIXED = 0, HF.FOVMODE_HORIZONTAL_FIXED = 1, HF.RIG_MODE_NONE = 0, HF.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, HF.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, HF.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, HF.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, HF.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, HF.RIG_MODE_VR = 20, HF.RIG_MODE_CUSTOM = 22, HF.MAX_SUPPORTED_UV_SETS = 6, HF.GL_ALPHA_EQUATION_ADD = 32774, HF.GL_ALPHA_EQUATION_MIN = 32775, HF.GL_ALPHA_EQUATION_MAX = 32776, HF.GL_ALPHA_EQUATION_SUBTRACT = 32778, HF.GL_ALPHA_EQUATION_REVERSE_SUBTRACT = 32779, HF.GL_ALPHA_FUNCTION_SRC = 768, HF.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_COLOR = 769, HF.GL_ALPHA_FUNCTION_SRC_ALPHA = 770, HF.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_ALPHA = 771, HF.GL_ALPHA_FUNCTION_DST_ALPHA = 772, HF.GL_ALPHA_FUNCTION_ONE_MINUS_DST_ALPHA = 773, HF.GL_ALPHA_FUNCTION_DST_COLOR = 774, HF.GL_ALPHA_FUNCTION_ONE_MINUS_DST_COLOR = 775, HF.GL_ALPHA_FUNCTION_SRC_ALPHA_SATURATED = 776, HF.GL_ALPHA_FUNCTION_CONSTANT_COLOR = 32769, HF.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_COLOR = 32770, HF.GL_ALPHA_FUNCTION_CONSTANT_ALPHA = 32771, HF.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_ALPHA = 32772, HF.GL_ALPHA_FUNCTION_SRC1_COLOR = 35065, HF.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_COLOR = 35066, HF.GL_ALPHA_FUNCTION_SRC1_ALPHA = 34185, HF.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_ALPHA = 35067, HF.SnippetUrl = "https://snippet.babylonjs.com", HF.FOGMODE_NONE = 0, HF.FOGMODE_EXP = 1, HF.FOGMODE_EXP2 = 2, HF.FOGMODE_LINEAR = 3, HF.BYTE = 5120, HF.UNSIGNED_BYTE = 5121, HF.SHORT = 5122, HF.UNSIGNED_SHORT = 5123, HF.INT = 5124, HF.UNSIGNED_INT = 5125, HF.FLOAT = 5126, HF.HALF_FLOAT = 5131, HF.PositionKind = "position", HF.NormalKind = "normal", HF.TangentKind = "tangent", HF.UVKind = "uv", HF.UV2Kind = "uv2", HF.UV3Kind = "uv3", HF.UV4Kind = "uv4", HF.UV5Kind = "uv5", HF.UV6Kind = "uv6", HF.ColorKind = "color", HF.ColorInstanceKind = "instanceColor", HF.MatricesIndicesKind = "matricesIndices", HF.MatricesWeightsKind = "matricesWeights", HF.MatricesIndicesExtraKind = "matricesIndicesExtra", HF.MatricesWeightsExtraKind = "matricesWeightsExtra", HF.ANIMATIONTYPE_FLOAT = 0, HF.ANIMATIONTYPE_VECTOR3 = 1, HF.ANIMATIONTYPE_QUATERNION = 2, HF.ANIMATIONTYPE_MATRIX = 3, HF.ANIMATIONTYPE_COLOR3 = 4, HF.ANIMATIONTYPE_COLOR4 = 7, HF.ANIMATIONTYPE_VECTOR2 = 5, HF.ANIMATIONTYPE_SIZE = 6, HF.ShadowMinZ = 0, HF.ShadowMaxZ = 1e4, HF.OUTLINELAYER_SAMPLING_TRIDIRECTIONAL = 0, HF.OUTLINELAYER_SAMPLING_OCTADIRECTIONAL = 1
  },
  54969: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => KF
    });
    var HF = pF(42813),
      oF = pF(42815),
      vF = pF(39410),
      WF = pF(43046),
      tF = pF(43017);
    let KF = (() => {
      var FF;
      let jF, pF, KF, zF, CF = WF.d,
        qF = [];
      return FF = class extends CF {
        constructor() {
          super(...arguments), this._position = (0, HF.k)(this, qF), this._needProjectionMatrixCompute = !0, this._viewMatrix = vF.e.Identity(), this._projectionMatrix = vF.e.Identity()
        }
        _setPosition(FF) {
          this._position = FF
        }
        get position() {
          return this._position
        }
        set position(FF) {
          this._setPosition(FF)
        }
        _setDirection(FF) {
          this._direction = FF
        }
        get direction() {
          return this._direction
        }
        set direction(FF) {
          this._setDirection(FF)
        }
        get shadowMinZ() {
          return this._shadowMinZ
        }
        set shadowMinZ(FF) {
          this._shadowMinZ = FF, this.forceProjectionMatrixCompute()
        }
        get shadowMaxZ() {
          return this._shadowMaxZ
        }
        set shadowMaxZ(FF) {
          this._shadowMaxZ = FF, this.forceProjectionMatrixCompute()
        }
        computeTransformedInformation() {
          return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = vF.q.Zero()), vF.q.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDirection || (this.transformedDirection = vF.q.Zero()), vF.q.TransformNormalToRef(this.direction, this.parent.getWorldMatrix(), this.transformedDirection)), !0)
        }
        getDepthScale() {
          return 50
        }
        getShadowDirection(FF) {
          return this.transformedDirection ? this.transformedDirection : this.direction
        }
        getAbsolutePosition() {
          return this.transformedPosition ? this.transformedPosition : this.position
        }
        setDirectionToTarget(FF) {
          return this.direction = vF.q.Normalize(FF.subtract(this.position)), this.direction
        }
        getRotation() {
          this.direction.normalize();
          const FF = vF.q.Cross(this.direction, tF.e.Y),
            jF = vF.q.Cross(FF, this.direction);
          return vF.q.RotationFromAxis(FF, jF, this.direction)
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
          super._initCache(), this._cache.position = vF.q.Zero()
        }
        _isSynchronized() {
          return !!this._cache.position.equals(this.position)
        }
        computeWorldMatrix(FF) {
          return !FF && this.isSynchronized() ? (this._currentRenderId = this.TE().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.wT(this.position), this._worldMatrix || (this._worldMatrix = vF.e.Identity()), vF.e.TranslationToRef(this.position.x, this.position.y, this.position.z, this._worldMatrix), this.parent && this.parent.getWorldMatrix && (this._worldMatrix.multiplyToRef(this.parent.getWorldMatrix(), this._worldMatrix), this._markSyncedWithParent()), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix)
        }
        getDepthMinZ(FF) {
          return void 0 !== this.shadowMinZ ? this.shadowMinZ : FF?.minZ || 0
        }
        getDepthMaxZ(FF) {
          return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : FF?.maxZ || 1e4
        }
        setShadowProjectionMatrix(FF, jF, pF) {
          return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(jF, pF, FF) : this._setDefaultShadowProjectionMatrix(FF, jF, pF), this
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
        }
        getViewMatrix(FF) {
          const jF = vF.m.wl[0];
          let pF = this.position;
          this.computeTransformedInformation() && (pF = this.transformedPosition), vF.q.NormalizeToRef(this.getShadowDirection(FF), jF), 1 === Math.abs(vF.q.Dot(jF, vF.q.Up())) && (jF.z = 1e-13);
          const HF = vF.m.wl[1];
          return pF.addToRef(jF, HF), vF.e.LookAtLHToRef(pF, HF, vF.q.Up(), this._viewMatrix), this._viewMatrix
        }
        getProjectionMatrix(FF, jF) {
          return this.setShadowProjectionMatrix(this._projectionMatrix, FF ?? this._viewMatrix, jF ?? []), this._projectionMatrix
        }
      }, (() => {
        const vF = "function" === typeof Symbol && Symbol.metadata ? Object.create(CF[Symbol.metadata] ?? null) : void 0;
        jF = [(0, oF.F)()], pF = [(0, oF.F)()], KF = [(0, oF.I)()], zF = [(0, oF.I)()], (0, HF.i)(FF, null, jF, {
          kind: "getter",
          name: "position",
          static: !1,
          private: !1,
          access: {
            has: FF => "position" in FF,
            get: FF => FF.position
          },
          metadata: vF
        }, null, qF), (0, HF.i)(FF, null, pF, {
          kind: "getter",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: FF => "direction" in FF,
            get: FF => FF.direction
          },
          metadata: vF
        }, null, qF), (0, HF.i)(FF, null, KF, {
          kind: "getter",
          name: "shadowMinZ",
          static: !1,
          private: !1,
          access: {
            has: FF => "shadowMinZ" in FF,
            get: FF => FF.shadowMinZ
          },
          metadata: vF
        }, null, qF), (0, HF.i)(FF, null, zF, {
          kind: "getter",
          name: "shadowMaxZ",
          static: !1,
          private: !1,
          access: {
            has: FF => "shadowMaxZ" in FF,
            get: FF => FF.shadowMaxZ
          },
          metadata: vF
        }, null, qF), vF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: vF
        })
      })(), FF
    })()
  },
  54981: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => oF
    });
    var HF = pF(43248);
    class oF extends HF.g {
      constructor(FF, jF, pF, oF, vF) {
        let WF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          tF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          KF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
          zF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          CF = arguments.length > 9 ? arguments[9] : void 0,
          qF = arguments.length > 10 ? arguments[10] : void 0,
          gF = arguments.length > 11 ? arguments[11] : void 0,
          iF = arguments.length > 12 ? arguments[12] : void 0;
        super(null, vF, !WF, tF, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, CF), this.format = oF, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== zF || (KF = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== zF || (KF = 1), this._texture = this._engine.createRawTexture(FF, jF, pF, oF, WF, tF, KF, null, zF, CF ?? 0, qF ?? !1, iF), this.wrapU = HF.g.CLAMP_ADDRESSMODE, this.wrapV = HF.g.CLAMP_ADDRESSMODE, this._waitingForData = !!gF && !FF)
      }
      update(FF) {
        this.updateMipLevel(FF, 0)
      }
      updateMipLevel(FF, jF) {
        this._getEngine().updateRawTexture(this._texture, FF, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, jF), this._waitingForData = !1
      }
      clone() {
        if (!this._texture) return super.clone();
        const FF = new oF(null, this.getSize().width, this.getSize().height, this.format, this.TE(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
        return FF._texture = this._texture, this._texture.incrementReferences(), FF
      }
      isReady() {
        return super.isReady() && !this._waitingForData
      }
      static CreateLuminanceTexture(FF, jF, pF, HF) {
        return new oF(FF, jF, pF, 1, HF, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateLuminanceAlphaTexture(FF, jF, pF, HF) {
        return new oF(FF, jF, pF, 2, HF, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateAlphaTexture(FF, jF, pF, HF) {
        return new oF(FF, jF, pF, 0, HF, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateRGBTexture(FF, jF, pF, HF) {
        return new oF(FF, jF, pF, 4, HF, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9])
      }
      static CreateRGBATexture(FF, jF, pF, HF) {
        return new oF(FF, jF, pF, 5, HF, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9], arguments.length > 10 && void 0 !== arguments[10] && arguments[10])
      }
      static CreateRGBAStorageTexture(FF, jF, pF, HF) {
        return new oF(FF, jF, pF, 5, HF, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, 1, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }
      static CreateRTexture(FF, jF, pF, vF) {
        let WF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          tF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          KF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : HF.g.TRILINEAR_SAMPLINGMODE;
        return new oF(FF, jF, pF, 6, vF, WF, tF, KF, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
      }
      static CreateRStorageTexture(FF, jF, pF, vF) {
        let WF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          tF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          KF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : HF.g.TRILINEAR_SAMPLINGMODE;
        return new oF(FF, jF, pF, 6, vF, WF, tF, KF, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
      }
    }
  },
  55021: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF.d
    });
    var HF = pF(43213);
    (0, HF.f)()
  },
  54971: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => HF.b
    });
    var HF = pF(43232);
    (0, HF.c)()
  },
  43232: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => gF,
      c: () => sF
    });
    var HF, oF, vF = pF(39509),
      WF = pF(42944),
      tF = pF(43187),
      KF = pF(43237),
      zF = pF(43073),
      CF = pF(43242),
      qF = pF(42697);
    class gF extends tF.b {
      _isShaderMaterial(FF) {
        return !!FF && "ShaderMaterial" === FF.getClassName()
      }
      constructor(FF) {
        let jF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          HF = arguments.length > 5 ? arguments[5] : void 0,
          oF = arguments.length > 6 ? arguments[6] : void 0,
          tF = arguments.length > 7 ? arguments[7] : void 0;
        super(FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, jF, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = HF, this.useVertexAlpha = oF, this.color = new vF.e(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, jF && (this.color = jF.color.clone(), this.alpha = jF.alpha, this.useVertexColor = jF.useVertexColor, this.useVertexAlpha = jF.useVertexAlpha), this.intersectionThreshold = .1;
        const KF = {
          attributes: [WF.j.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? KF.defines.push("#define VERTEXALPHA") : KF.needAlphaBlending = !1, this.useVertexColor ? (KF.defines.push("#define VERTEXCOLOR"), KF.attributes.push(WF.j.ColorKind)) : (KF.uniforms.push("color"), this._color4 = new vF.h), tF) this.material = tF;
        else {
          this.TE().Gl().isWebGPU && !gF.ForceGLSL && (this._shaderLanguage = 1), KF.shaderLanguage = this._shaderLanguage, KF.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([pF.e(678).then((() => pF(55993))), pF.e(684).then((() => pF(55996)))]) : await Promise.all([pF.e(660).then((() => pF(55999))), pF.e(666).then((() => pF(56002)))])
          };
          const FF = new CF.t("colorShader", this.TE(), "color", KF, !1);
          FF.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(FF)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(FF) {
        const jF = this.material;
        if (jF === FF) return;
        const pF = jF && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(FF), pF && jF?.dispose()
      }
      _setInternalMaterial(FF) {
        this._setMaterial(FF), this.material && (this.material.fillMode = zF.d.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(FF) {}
      _bind(FF, jF) {
        if (!this._geometry) return this;
        const pF = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(jF, pF) : this._geometry._bind(jF, pF, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: FF,
            g: jF,
            b: pF
          } = this.color;
          this._color4.set(FF, jF, pF, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(FF, jF, pF) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const HF = this.TE().Gl();
        return this._unIndexed ? HF.drawArraysType(zF.d.LineListDrawMode, FF.verticesStart, FF.verticesCount, pF) : HF.drawElementsType(zF.d.LineListDrawMode, FF.indexStart, FF.indexCount, pF), this
      }
      dispose(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || jF) && this.material?.dispose(!1, !1, !0), super.dispose(FF)
      }
      clone(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        if (jF && void 0 === jF._addToSceneRootNodes) {
          const pF = jF;
          return pF.source = this, new gF(FF, this.TE(), pF.parent, pF.source, pF.doNotCloneChildren)
        }
        return new gF(FF, this.TE(), jF, this, pF)
      }
      createInstance(FF) {
        const jF = new iF(FF, this);
        if (this.vU) {
          jF.vU = {};
          for (const FF in this.vU) jF.vU[FF] = this.vU[FF]
        }
        return jF
      }
      serialize(FF) {
        super.serialize(FF), FF.color = this.color.RvF(), FF.alpha = this.alpha
      }
      static Parse(FF, jF) {
        const pF = new gF(FF.name, jF);
        return pF.color = vF.e.FromArray(FF.color), pF.alpha = FF.alpha, pF
      }
    }
    gF.ForceGLSL = !1;
    class iF extends KF.b {
      constructor(FF, jF) {
        super(FF, jF), this.intersectionThreshold = jF.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let lF = !1;

    function sF() {
      lF || (lF = !0, tF.b._LinesMeshParser = (FF, jF) => gF.Parse(FF, jF))
    }(HF = gF.prototype).enableEdgesRendering ?? (HF.enableEdgesRendering = (0, qF.k)("LinesMesh", "enableEdgesRendering")), (oF = iF.prototype).enableEdgesRendering ?? (oF.enableEdgesRendering = (0, qF.k)("InstancedLinesMesh", "enableEdgesRendering"))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);