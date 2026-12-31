import Foundation

/// A drawing for a labelled control. The containing control owns accessibility,
/// input handling and its hit area. Sizes are given in points.
public struct InksetIcon: Equatable, Sendable {
    public let name: InksetIconName
    public let size: CGFloat
    private var isSaved = false

    public init(_ name: InksetIconName, size: CGFloat = 24) {
        precondition(size.isFinite && size > 0, "Size must be positive and finite")
        self.name = name
        self.size = size
    }

    public static func bookmark(saved: Bool, size: CGFloat = 24) -> Self {
        var icon = Self(.bookmark, size: size)
        icon.isSaved = saved
        return icon
    }

    public var assetName: String {
        let suffix: String
        if isSaved {
            suffix = "-saved"
        } else if size <= 16 && name.hasCompactDrawing {
            suffix = "-compact"
        } else {
            suffix = ""
        }
        return "inkset-" + name.rawValue + suffix
    }
}

#if canImport(SwiftUI)
import SwiftUI

extension InksetIcon: View {
    public var body: some View {
        Image(decorative: assetName, bundle: .module)
            .renderingMode(.template)
            .resizable()
            .frame(width: size, height: size)
            .accessibilityHidden(true)
    }
}
#endif
