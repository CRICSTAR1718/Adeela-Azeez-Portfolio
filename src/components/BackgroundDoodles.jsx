function BackgroundDoodles() {
    return (
        <>
            {/* Top Left Blob */}
            <div className="absolute top-20 left-10 w-32 h-32 bg-[#EFE7DA] rounded-full blur-3xl opacity-70" />

            {/* Dot Grid */}
            <div className="absolute top-40 right-20 grid grid-cols-4 gap-2 opacity-30">
                {[...Array(16)].map((_, i) => (
                    <div key={i} className="w-2 h-2 rounded-full bg-[#C89F65]" />
                ))}
            </div>

            {/* Code Symbol */}
            <div className="absolute top-125 left-20 text-6xl text-[#C89F65]/20 font-bold">
                {"</>"}
            </div>

            {/* Bottom Right Blob */}
            <div className="absolute bottom-40 right-10 w-40 h-40 bg-[#EFE7DA] rounded-full blur-3xl opacity-50" />
        </>
    );
}

export default BackgroundDoodles;