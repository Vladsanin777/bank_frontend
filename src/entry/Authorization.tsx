import AuthLink from "#entry/AuthLink"
 

function Authorization() {
    return (
        <>
            <AuthLink
                pathname="/login"
                search="?method=phone"
            >
                По телефону и паролю
            </AuthLink>

            <AuthLink
                pathname="/login"
                search="?method=card"
            >
                По номеру карты и паролю
            </AuthLink>

            <AuthLink
                pathname="/login"
                search="?method=email"
            >
                По почте и паролю
            </AuthLink>

            <AuthLink
                pathname="/rates"
            >
                Стать клиентом
            </AuthLink>
        </>
    )
}

export default Authorization
