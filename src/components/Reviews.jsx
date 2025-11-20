import { useEffect, useState } from 'react'
import { apiGetReviews, apiAddReview } from '../api/shop'

export default function Reviews({ productId }) {
    const [reviews, setReviews] = useState([])
    const [comment, setComment] = useState('')
    const [rating, setRating] = useState(5)
    const user = JSON.parse(localStorage.getItem('current_user'))

    useEffect(() => {
        apiGetReviews(productId).then(setReviews)
    }, [productId])

    const handleSubmit = async (e) => {
        e.preventDefault()
        if(!user) return alert("Нужна авторизация")

        try {
            const newReview = {
                productId,
                userId: user.userId,
                rating: Number(rating),
                comment
            }
            await apiAddReview(newReview)
            setReviews([...reviews, { ...newReview, userName: user.name }])
            setComment('')
        } catch(e) { alert(e.message) }
    }

    return (
        <div className="reviews-container">
            <h4>Отзывы ({reviews.length})</h4>
            
            <div className="reviews-list">
                {reviews.length === 0 && <p className="no-reviews">Отзывов пока нет.</p>}
                {reviews.map((r, i) => (
                    <div key={i} className="review-item">
                        <div className="review-header">
                            <strong>{r.userName}</strong> 
                            <span className="star-rating">★{r.rating}</span>
                        </div>
                        <div>{r.comment}</div>
                    </div>
                ))}
            </div>

            {user ? (
                <form onSubmit={handleSubmit}>
                    <div className="review-form-row">
                        <select value={rating} onChange={e => setRating(e.target.value)}>
                            {[5,4,3,2,1].map(n => <option key={n} value={n}>{n} зв.</option>)}
                        </select>
                        <input 
                            className="review-input"
                            value={comment} 
                            onChange={e => setComment(e.target.value)} 
                            placeholder="Напишите отзыв..." 
                            required 
                        />
                    </div>
                    <button type="submit" className="small">Отправить</button>
                </form>
            ) : <p className="login-prompt">Войдите, чтобы оставить отзыв.</p>}
        </div>
    )
}