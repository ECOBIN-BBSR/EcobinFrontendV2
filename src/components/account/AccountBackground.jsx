function AccountBackground() {
    return (
        <div className="account-background" aria-hidden="true">

            {/* Upper-right globe and leaves */}
            <svg
                className="account-globe"
                viewBox="0 0 420 300"
                xmlns="http://www.w3.org/2000/svg"
            >
                <circle cx="270" cy="130" r="115" fill="#B8EBC9" opacity=".35" />
                <circle cx="270" cy="130" r="86" fill="#A4E4B8" opacity=".45" />

                <circle
                    cx="270"
                    cy="130"
                    r="68"
                    fill="none"
                    stroke="#62BE80"
                    strokeWidth="2"
                    opacity=".5"
                />

                <path
                    d="M202 130h136 M270 62c-32 35-32 101 0 136
                       M270 62c32 35 32 101 0 136"
                    fill="none"
                    stroke="#62BE80"
                    strokeWidth="2"
                    opacity=".5"
                />

                {/* Globe continents */}
                <path
                    d="M238 83l20-10 13 9-5 13-18 4-10-16
                       M285 103l20-8 12 13-8 16-18-3-6-18
                       M248 139l17-8 17 12-4 21-17 9-13-17
                       M293 153l15-7 13 13-10 18-16-4-2-20"
                    fill="#FFFFFF"
                    opacity=".8"
                />

                {/* Leaf on the right */}
                <path
                    d="M355 75c12-40 40-55 69-48-7 35-31 54-69 48Z"
                    fill="#39B96B"
                    opacity=".8"
                />
                <path
                    d="M357 75l53-43"
                    stroke="#16834A"
                    strokeWidth="2"
                    fill="none"
                />

                {/* Floating leaf */}
                <path
                    d="M105 195c28-48 65-58 103-33-22 40-57 51-103 33Z"
                    fill="#8AD7A2"
                    opacity=".5"
                />
            </svg>

            {/* Bottom-left botanical decoration */}
            <svg
                className="account-leaves"
                viewBox="0 0 400 350"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M-10 340C90 245 105 150 85 35"
                    stroke="#64C486"
                    strokeWidth="5"
                    fill="none"
                    opacity=".4"
                />

                <path
                    d="M5 235C5 160 43 112 105 100
                       C112 168 75 216 5 235Z"
                    fill="#8DDBA7"
                    opacity=".45"
                />

                <path
                    d="M40 290C78 222 136 202 200 230
                       C169 292 111 314 40 290Z"
                    fill="#A5E6B9"
                    opacity=".55"
                />

                <path
                    d="M100 340C147 280 210 270 270 307
                       C228 353 170 364 100 340Z"
                    fill="#75D195"
                    opacity=".5"
                />

                {/* Recycling symbol */}
                <g
                    transform="translate(185 105)"
                    fill="none"
                    stroke="#35B76B"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity=".55"
                >
                    <path d="M-24 -17l13 -22 17 2" />
                    <path d="M5 -37l-4 17 16 -8" />

                    <path d="M31 -5l14 22-11 17" />
                    <path d="M34 34l-16 -8 16 -9" />

                    <path d="M-5 39l-26 0-9 -18" />
                    <path d="M-40 21l16 -7-1 18" />
                </g>
            </svg>

        </div>
    );
}

export default AccountBackground;
